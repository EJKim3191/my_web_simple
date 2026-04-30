"use client";

import Link from "next/link";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useT } from "next-i18next/client";

const NAV_ITEMS = [
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "experience", href: "/experience" },
  { key: "contact", href: "/contact" },
];

export default function Footer() {
  const { t } = useT("nav");

  return (
    <footer className="w-full border-t border-foreground/10 bg-background/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-2 gap-y-2"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative rounded-full px-3 py-2 text-sm font-medium text-foreground/70 transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
            >
              {t(`items.${item.key}`)}
              <span className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-foreground/40 transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
          <p className="text-sm text-foreground/60">{t("footerTagline")}</p>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
