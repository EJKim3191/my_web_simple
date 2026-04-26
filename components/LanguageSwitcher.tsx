"use client";
import { useChangeLanguage } from "next-i18next/client";

export function LanguageSwitcher() {
  const changeLanguage = useChangeLanguage();
  return (
    <div>
      <button onClick={() => changeLanguage("ko")}>한국어</button>
      <span> | </span>
      <button onClick={() => changeLanguage("en")}>English</button>
    </div>
  );
}
