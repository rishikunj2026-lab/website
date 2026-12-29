"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export function Header() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/activities", label: t.nav.activities },
    { href: "/blood-donation", label: t.nav.bloodDonation },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/volunteer", label: t.nav.volunteer },
    { href: "/contact", label: t.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#142C4C]/10 shadow-[0_2px_16px_-6px_rgba(20,44,76,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-22 gap-4">
          <Link
            href="/"
            className="relative flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E98A08] rounded-xl"
            onClick={() => setMobileOpen(false)}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-3 inset-y-1 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,181,46,0.24),transparent_72%)] blur-xs transition-opacity duration-300 group-hover:opacity-100 opacity-80"
            />
            <div className="animate-logo-float relative h-16 w-52 sm:h-20 sm:w-64 shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/rishikunj-wordmark.png"
                alt={t.brand.fullName}
                fill
                sizes="256px"
                priority
                className="object-contain object-left scale-110 origin-left"
              />
            </div>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-2 text-sm font-semibold"
          >
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 rounded-lg transition-colors duration-200 after:content-[''] after:absolute after:left-3.5 after:right-3.5 after:bottom-1 after:h-[2px] after:rounded-full after:bg-[#E98A08] after:transition-transform after:duration-200 ${
                    active
                      ? "text-[#142C4C] bg-[#FFF9ED] after:scale-x-100"
                      : "text-[#667085] hover:text-[#142C4C] hover:bg-slate-50/80 after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-[#142C4C] hover:bg-[#FFF9ED] transition-colors"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden pb-4 pt-2 border-t border-slate-100 flex flex-col gap-1"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? "bg-[#FFF9ED] text-[#142C4C] border border-[#F5B52E]/40"
                    : "text-[#667085] hover:text-[#142C4C] hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#667085] hover:text-[#142C4C] hover:bg-slate-50"
            >
              {t.nav.admin}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
