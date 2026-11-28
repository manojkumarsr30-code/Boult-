const TOKEN_PROPERTY = "GOOGLE_APPS_SCRIPT_TOKEN";
const IDEMPOTENCY_TTL_SECONDS = 21600;
const ALLOWED_BUSINESS_TYPES = [
  "Retail",
  "Wholesale or Distribution",
  "Food and Dining",
  "Services",
  "Other",
];
const EMAIL_SUBJECT = "Thank You for Reaching Out to BOULT!";

function doPost(e) {
  const contentType = e && e.postData && e.postData.type;
  const contents = e && e.postData && e.postData.contents;
  if (!contentType || !/^application\/json(?:\s*;|$)/i.test(contentType) || !contents) {
    return jsonResponse_({ success: false, error: "INVALID_CONTENT_TYPE" });
  }

  let data;
  try {
    data = JSON.parse(contents);
  } catch (error) {
    return jsonResponse_({ success: false, error: "INVALID_JSON" });
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return jsonResponse_({ success: false, error: "INVALID_ENQUIRY" });
  }

  const configuredToken = PropertiesService.getScriptProperties().getProperty(TOKEN_PROPERTY);
  const scriptPropertyPresent = typeof configuredToken === "string" && Boolean(configuredToken.trim());
  const incomingTokenPresent = typeof data.token === "string" && Boolean(data.token.trim());
  if (!scriptPropertyPresent) {
    console.error("[doPost] Authentication diagnostic", {
      stage: "script_property",
      propertyKey: TOKEN_PROPERTY,
      scriptPropertyPresent: false,
      incomingTokenPresent: incomingTokenPresent,
      comparisonSucceeded: false,
    });
    return jsonResponse_({ success: false, error: "UNAUTHORIZED" });
  }

  if (!incomingTokenPresent) {
    console.error("[doPost] Authentication diagnostic", {
      stage: "request_payload",
      propertyKey: TOKEN_PROPERTY,
      scriptPropertyPresent: true,
      incomingTokenPresent: false,
      comparisonSucceeded: false,
    });
    return jsonResponse_({ success: false, error: "UNAUTHORIZED" });
  }

  const expectedToken = configuredToken.trim();
  const tokenMatches = constantTimeEquals_(data.token.trim(), expectedToken);
  console.info("[doPost] Authentication diagnostic", {
    stage: "token_comparison",
    propertyKey: TOKEN_PROPERTY,
    scriptPropertyPresent: true,
    incomingTokenPresent: true,
    comparisonSucceeded: tokenMatches,
  });
  if (!tokenMatches) {
    return jsonResponse_({ success: false, error: "UNAUTHORIZED" });
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const business = typeof data.business === "string" ? data.business.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const requestId = typeof data.idempotencyKey === "string" ? data.idempotencyKey.trim() : "";

  if (
    !name ||
    name.length > 120 ||
    /[\u0000-\u001f\u007f]/.test(name) ||
    !isValidEmail_(email) ||
    ALLOWED_BUSINESS_TYPES.indexOf(business) === -1 ||
    message.length > 5000 ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId)
  ) {
    return jsonResponse_({ success: false, error: "INVALID_ENQUIRY" });
  }

  const fingerprint = Utilities.base64EncodeWebSafe(
    Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256,
      JSON.stringify({ name: name, email: email.toLowerCase(), business: business, message: message }),
      Utilities.Charset.UTF_8
    )
  );
  const cache = CacheService.getScriptCache();
  const cacheKey = "boult-enquiry-" + requestId;
  const lock = LockService.getScriptLock();

  if (!lock.tryLock(10000)) {
    return jsonResponse_({ success: false, error: "BUSY", requestId: requestId });
  }

  try {
    const cachedFingerprint = cache.get(cacheKey);
    if (cachedFingerprint) {
      if (cachedFingerprint !== fingerprint) {
        return jsonResponse_({ success: false, error: "IDEMPOTENCY_CONFLICT", requestId: requestId });
      }
      return jsonResponse_({ success: true, emailSent: true, duplicate: true, requestId: requestId });
    }

    const body = [
      "Thank you for reaching out.",
      "",
      "Hello " + name + ",",
      "",
      "Thank you for reaching out to the Boult team!",
      "",
      "Your message has been recorded successfully. We truly appreciate your interest in our product and services.",
      "",
      "Our team will contact you through a phone call within 2–3 working days to assist you with your enquiry.",
      "",
      "Thank you for choosing Boult. We look forward to serving you!",
      "",
      "Warm Regards,",
      "",
      "Boult Team",
    ].join("\n");
    const htmlBody = [
      "<p>Thank you for reaching out.</p>",
      "<p>Hello " + htmlEscape_(name) + ",</p>",
      "<p>Thank you for reaching out to the Boult team!</p>",
      "<p>Your message has been recorded successfully. We truly appreciate your interest in our product and services.</p>",
      "<p>Our team will contact you through a phone call within <strong>2–3 working days</strong> to assist you with your enquiry.</p>",
      "<p>Thank you for choosing Boult. We look forward to serving you!</p>",
      "<p>Warm Regards,</p>",
      "<p><strong>Boult Team</strong></p>",
    ].join("");

    try {
      MailApp.sendEmail({
        to: email,
        subject: EMAIL_SUBJECT,
        body: body,
        htmlBody: htmlBody,
      });
    } catch (error) {
      return jsonResponse_({ success: false, error: "EMAIL_SEND_FAILED", requestId: requestId });
    }

    cache.put(cacheKey, fingerprint, IDEMPOTENCY_TTL_SECONDS);
    return jsonResponse_({ success: true, emailSent: true, duplicate: false, requestId: requestId });
  } finally {
    lock.releaseLock();
  }
}

function isValidEmail_(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function constantTimeEquals_(actual, expected) {
  if (actual.length !== expected.length) return false;
  let difference = 0;
  for (let index = 0; index < actual.length; index += 1) {
    difference |= actual.charCodeAt(index) ^ expected.charCodeAt(index);
  }
  return difference === 0;
}

function htmlEscape_(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
