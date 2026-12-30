import React from "react";
import { RishikunjLoader } from "@/components/ui/RishikunjLoader";

export default function RootLoading() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#FFF9ED]">
      <RishikunjLoader size="lg" />
    </div>
  );
}
