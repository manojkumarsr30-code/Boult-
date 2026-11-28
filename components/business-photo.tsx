"use client";

import Image from "next/image";
import { useState } from "react";

type BusinessPhotoProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

const fallbackImage = "/assets/images/business-fallback.webp";

export function BusinessPhoto({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw",
}: BusinessPhotoProps) {
  const [imageSource, setImageSource] = useState(src);
  const [usingFallback, setUsingFallback] = useState(false);

  return (
    <span className={`business-photo ${className}`.trim()}>
      <Image
        src={imageSource}
        alt={usingFallback ? "Business workspace" : alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        onError={() => {
          if (!usingFallback) {
            setUsingFallback(true);
            setImageSource(fallbackImage);
          }
        }}
      />
    </span>
  );
}
