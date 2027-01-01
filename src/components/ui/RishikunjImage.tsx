"use client";

import React, { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";
import { RishikunjLoader } from "@/components/ui/RishikunjLoader";

interface RishikunjImageProps extends ImageProps {
  wrapperClassName?: string;
  loaderSize?: "sm" | "md";
  fallbackSrc?: string;
}

/**
 * Next.js Image wrapper that displays the Rishikunj medallion loader
 * until the actual image finishes loading, handles already-cached images,
 * bypasses double-hop optimization for /api/media/, and retries/falls back on error.
 */
export function RishikunjImage({
  wrapperClassName = "",
  loaderSize = "sm",
  fallbackSrc = "/images/community.svg",
  className = "",
  onLoad,
  onError,
  src,
  alt,
  unoptimized,
  ...props
}: RishikunjImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [failed, setFailed] = useState(false);

  const isMediaApi = typeof src === "string" && src.startsWith("/api/media/");

  const effectiveSrc = failed
    ? fallbackSrc
    : retryCount > 0 && typeof src === "string"
      ? `${src}${src.includes("?") ? "&" : "?"}retry=${retryCount}`
      : src;

  // Handle images that already finished loading from browser cache before hydration
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const t = setTimeout(() => setLoaded(true), 0);
      return () => clearTimeout(t);
    }
    const safety = setTimeout(() => setLoaded(true), 2000);
    return () => clearTimeout(safety);
  }, [effectiveSrc]);

  return (
    <div className={`relative w-full h-full overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 flex items-center justify-center"
        >
          <RishikunjLoader size={loaderSize} />
        </div>
      )}
      <Image
        ref={imgRef}
        alt={alt}
        {...props}
        src={effectiveSrc}
        unoptimized={unoptimized ?? isMediaApi}
        className={`${className} transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          if (retryCount === 0 && typeof src === "string" && src !== fallbackSrc) {
            setRetryCount(1);
            return;
          }
          setFailed(true);
          setLoaded(true);
          onError?.(e);
        }}
      />
    </div>
  );
}
