import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NavigationLoader } from "@/components/providers/NavigationLoader";

/**
 * Shared persistent shell for all public routes.
 * Keeping Header and Footer in a route-group layout prevents them from
 * unmounting and remounting on every navbar route transition.
 */
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <NavigationLoader />
      <Header />
      <div className="flex-1 flex flex-col">{children}</div>
      <Footer />
    </div>
  );
}
