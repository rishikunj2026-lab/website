import React from "react";
import { RishikunjLoader } from "@/components/ui/RishikunjLoader";

export default function PublicLoading() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
      <RishikunjLoader size="lg" />
    </div>
  );
}
