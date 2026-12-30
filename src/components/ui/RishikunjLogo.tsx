import React from "react";
import Image from "next/image";

export function RishikunjLogo({
  className = "w-10 h-10",
}: {
  className?: string;
}) {
  return (
    <div className={`${className} relative shrink-0 rounded-full overflow-hidden`}>
      <Image
        src="/images/rishikunj-logo.png"
        alt="सेवाश्री श्री ऋषिकुञ्ज शिक्षा एवं समाज सेवा समिति, संदला"
        fill
        sizes="64px"
        className="object-contain"
        priority
      />
    </div>
  );
}
