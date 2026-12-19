import { useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";

const links = [
  { label: "關於我們", href: "#about" },
  { label: "精選菜單", href: "#menu" },
  { label: "門市資訊", href: "#location" },
  { label: "立即預約", href: "#booking" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#2C2A29]/10 bg-[#FAF8F5]/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-4 md:px-8 md:py-5">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="flex items-baseline gap-2.5 transition-opacity hover:opacity-70"
        >
          <span className="font-heading text-lg tracking-[0.18em] md:text-xl">晨光焙煎所</span>
          <span className="hidden text-[10px] uppercase tracking-[0.32em] text-[#2C2A29]/45 sm:block">
            Morning Sun
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-[13px] tracking-[0.2em] text-[#2C2A29]/70 transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-[#C87D4B] after:transition-all after:duration-300 hover:text-[#C87D4B] hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "關閉選單" : "開啟選單"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2C2A29]/15 transition-colors duration-300 hover:border-[#C87D4B] hover:text-[#C87D4B] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-[#2C2A29]/10 transition-all duration-500 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <ul className="space-y-1 px-4 py-4">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-sm tracking-[0.16em] text-[#2C2A29]/80 transition-colors duration-300 hover:bg-[#2C2A29]/5 hover:text-[#C87D4B]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}