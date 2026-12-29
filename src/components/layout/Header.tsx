"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Droplets } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { RishikunjLogo } from "@/components/ui/RishikunjLogo";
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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 min-w-0"
            onClick={() => setMobileOpen(false)}
          >
            <RishikunjLogo className="w-10 h-10 sm:w-11 sm:h-11" />
            <div className="min-w-0">
              <div className="text-lg sm:text-xl font-extrabold text-[#0f294a] tracking-tight truncate">
                {t.brand.name}
              </div>
              <div className="hidden sm:block text-[11px] text-slate-500 font-medium truncate">
                {t.brand.shortLocation}
              </div>
            </div>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 text-sm font-semibold"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  isActive(item.href)
                    ? "text-[#0f294a] bg-slate-100"
                    : "text-slate-600 hover:text-[#0f294a] hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <LanguageSwitcher />

            <Link
              href="/blood-donation"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors"
            >
              <Droplets className="w-4 h-4" />
              <span>{t.nav.donateBloodCta}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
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
                className={`px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? "bg-slate-100 text-[#0f294a]"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-500 hover:bg-slate-50"
            >
              {t.nav.admin}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
