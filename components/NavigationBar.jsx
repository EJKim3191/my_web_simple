import Link from "next/link";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV_ITEMS = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

export default function NavigationBar({
  brand = "Your Name",
  items = NAV_ITEMS,
}) {
  return (
    <header className="w-full border-b border-foreground/10 shadow-sm shadow-black/5">
      <nav className="mx-auto flex w-full items-center justify-between px-6 py-4">
        <div className="font-semibold">
          <Link href="/" aria-label={`${brand} home`}>
            {brand}
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm">
              {item.label}
            </Link>
          ))}
        </div>
        <LanguageSwitcher />
      </nav>
    </header>
  );
}
