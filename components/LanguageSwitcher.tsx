"use client";
import { useChangeLanguage } from "next-i18next/client";
import { useT } from "next-i18next/client";

export function LanguageSwitcher() {
  const changeLanguage = useChangeLanguage();
  const { i18n } = useT();
  const current = i18n.language;

  const options: Array<{ code: "ko" | "en"; label: string }> = [
    { code: "ko", label: "KO" },
    { code: "en", label: "EN" },
  ];

  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-foreground/10 bg-background/60 p-1 shadow-sm shadow-black/5"
    >
      {options.map((opt) => {
        const active = current?.startsWith(opt.code);
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => changeLanguage(opt.code)}
            aria-pressed={active}
            className={[
              "relative inline-flex h-8 items-center justify-center rounded-full px-3 text-xs font-semibold tracking-wide transition",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20",
              active
                ? "bg-foreground text-background"
                : "text-foreground/70 hover:text-foreground",
            ].join(" ")}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
