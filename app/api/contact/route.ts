import { NextResponse } from "next/server";

const businessTypes = new Set([
  "Retail",
  "Wholesale or Distribution",
  "Food and Dining",
  "Services",
  "Other",
]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const idempotencyPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const appsScriptErrorCodes = new Set([
  "INVALID_CONTENT_TYPE",
  "INVALID_JSON",
  "UNAUTHORIZED",
  "INVALID_ENQUIRY",
  "BUSY",
  "IDEMPOTENCY_CONFLICT",
  "EMAIL_SEND_FAILED",
]);

type ContactEnquiry = {
  name: string;
  email: string;
  business: string;
  message: string;
};

type AppsScriptResponse = {
  success: boolean;
  emailSent: boolean;
  requestId: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAppsScriptSuccess(value: unknown, requestId: string): value is AppsScriptResponse {
  return (
    isRecord(value) &&
    value.success === true &&
    value.emailSent === true &&
    value.requestId === requestId
  );
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status });
}

function validateEnquiry(value: unknown): ContactEnquiry | null {
  if (!isRecord(value)) return null;

  const { name, email, business, message } = value;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof business !== "string" ||
    (message !== undefined && typeof message !== "string")
  ) {
    return null;
  }

  const enquiry = {
    name: name.trim(),
    email: email.trim(),
    business: business.trim(),
    message: typeof message === "string" ? message.trim() : "",
  };

  if (
    !enquiry.name ||
    enquiry.name.length > 120 ||
    /[\u0000-\u001f\u007f]/.test(enquiry.name) ||
    !emailPattern.test(enquiry.email) ||
    enquiry.email.length > 254 ||
    !businessTypes.has(enquiry.business) ||
    enquiry.message.length > 5000
  ) {
    return null;
  }

  return enquiry;
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return jsonError("Please submit a valid enquiry.", 415);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_000) {
    return jsonError("The enquiry is too large to submit.", 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Please submit a valid enquiry.", 400);
  }

  const enquiry = validateEnquiry(body);
  if (!enquiry) {
    return jsonError("Enter your name, a valid work email, and a business type.", 400);
  }

  const idempotencyKey = request.headers.get("Idempotency-Key") || "";
  if (!idempotencyPattern.test(idempotencyKey)) {
    return jsonError("Please retry your enquiry.", 400);
  }

  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const scriptToken = process.env.GOOGLE_APPS_SCRIPT_TOKEN?.trim();
  const missingConfiguration = [
    !scriptUrl && "GOOGLE_APPS_SCRIPT_URL",
    !scriptToken && "GOOGLE_APPS_SCRIPT_TOKEN",
  ].filter((key): key is string => Boolean(key));
  if (missingConfiguration.length > 0 || !scriptUrl || !scriptToken) {
    console.error("[api/contact] Apps Script configuration missing", {
      missing: missingConfiguration,
    });
    return jsonError("The enquiry email service is not configured. Please try again later.", 503);
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(scriptUrl);
  } catch {
    console.error("[api/contact] Apps Script URL configuration is invalid", {
      reason: "url_parse_failed",
    });
    return jsonError("The enquiry email service is not configured correctly.", 503);
  }
  if (
    parsedUrl.protocol !== "https:" ||
    parsedUrl.hostname !== "script.google.com" ||
    !/^\/macros\/s\/[^/]+\/exec$/.test(parsedUrl.pathname) ||
    parsedUrl.search ||
    parsedUrl.hash
  ) {
    console.error("[api/contact] Apps Script URL configuration is invalid", {
      reason: "unexpected_url_format",
    });
    return jsonError("The enquiry email service is not configured correctly.", 503);
  }

  let appsScriptResponse: Response;
  console.info("[api/contact] Apps Script authentication diagnostic", {
    stage: "backend_payload",
    tokenConfigured: Boolean(scriptToken),
    tokenField: "token",
    tokenIncluded: Boolean(scriptToken),
  });
  try {
    appsScriptResponse = await fetch(parsedUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...enquiry,
        idempotencyKey,
        token: scriptToken,
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(20_000),
      cache: "no-store",
    });
  } catch (error) {
    console.error("[api/contact] Apps Script request failed", {
      reason: error instanceof Error ? error.name : "unknown_error",
    });
    return jsonError("We couldn't send the confirmation email. Please try again shortly.", 502);
  }

  let appsScriptPayload: unknown;
  try {
    appsScriptPayload = await appsScriptResponse.json();
  } catch {
    console.error("[api/contact] Apps Script returned a non-JSON response", {
      httpStatus: appsScriptResponse.status,
    });
    return jsonError("The confirmation email service returned an invalid response.", 502);
  }

  if (!appsScriptResponse.ok || !isAppsScriptSuccess(appsScriptPayload, idempotencyKey)) {
    const remoteError = isRecord(appsScriptPayload) && typeof appsScriptPayload.error === "string"
      ? appsScriptPayload.error
      : "";
    console.error("[api/contact] Apps Script did not confirm email processing", {
      httpStatus: appsScriptResponse.status,
      reason: appsScriptErrorCodes.has(remoteError) ? remoteError : "unexpected_response",
    });
    return jsonError("We couldn't send the confirmation email. Please try again shortly.", 502);
  }

  console.info("[api/contact] Apps Script confirmed email processing");
  return NextResponse.json({
    success: true,
    message: "We received your enquiry and the confirmation email was accepted for delivery.",
  });
}
