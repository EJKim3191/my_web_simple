"use client";

import Link from "next/link";
import { useT } from "next-i18next/client";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";
import yungju from "@/public/yungju.svg";
import Image from "next/image";

type NavItem = { label: string; href: string };

export default function NavigationBar({
  brand = "Yungju Kim",
  items,
}: {
  brand?: string;
  items?: NavItem[];
}) {
  const { t } = useT("nav");
  const resolvedItems: NavItem[] = items ?? [
    { label: t("items.about"), href: "/about" },
    { label: t("items.projects"), href: "/projects" },
    { label: t("items.experience"), href: "/experience" },
    { label: t("items.contact"), href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-foreground/10 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            aria-label={t("brandAriaHome", { brand })}
            className="text-sm font-semibold tracking-tight text-foreground/90 hover:text-foreground"
          >
            <Image src={yungju} alt={brand} width={50} height={50} />
          </Link>

          <div className="hidden items-center gap-1 sm:flex">
            {resolvedItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative rounded-full px-3 py-2 text-sm font-medium text-foreground/70 transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
              >
                {item.label}
                <span className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-foreground/50 transition-transform duration-200 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="sm:hidden">
            <Link
              href="/projects"
              className="rounded-full border border-foreground/10 bg-background/60 px-3 py-2 text-sm font-medium text-foreground/80 shadow-sm shadow-black/5 hover:border-foreground/20 hover:text-foreground"
            >
              {t("items.projects")}
            </Link>
          </div>
          <LanguageSwitcher />
        </div>
      </nav>
    </header>
  );
}
