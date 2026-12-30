"use client";

import React, { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { RishikunjLoader } from "@/components/ui/RishikunjLoader";

interface RishikunjImageProps extends ImageProps {
  wrapperClassName?: string;
  loaderSize?: "sm" | "md";
}

/**
 * Next.js Image wrapper that displays the Rishikunj circular logo loader
 * until the actual image finishes loading.
 */
export function RishikunjImage({
  wrapperClassName = "",
  loaderSize = "sm",
  className = "",
  onLoad,
  onError,
  alt,
  ...props
}: RishikunjImageProps) {
  const [loaded, setLoaded] = useState(false);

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
        alt={alt}
        {...props}
        className={`${className} transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoaded(true);
          onError?.(e);
        }}
      />
    </div>
  );
}
