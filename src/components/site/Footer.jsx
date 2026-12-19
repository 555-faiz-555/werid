import { Instagram, Facebook, MessageCircle, ArrowUp } from "lucide-react";

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/" },
  { icon: MessageCircle, label: "LINE", href: "https://line.me/" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#2C2A29]/10 px-5 py-12 md:px-8 md:py-14">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="font-heading text-lg tracking-[0.18em]">晨光焙煎所</div>
            <p className="mt-2 text-[12.5px] font-light tracking-[0.06em] text-[#2C2A29]/55">
              Morning Sun Roastery · 台北市大安區青田街 12 巷 8 號
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2C2A29]/15 text-[#2C2A29]/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C87D4B] hover:text-[#C87D4B]"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </a>
              );
            })}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="回到頂部"
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#2C2A29] text-[#FAF8F5] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C87D4B]"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <div className="h-px w-full bg-[#2C2A29]/10" />

        <div className="flex flex-col justify-between gap-2 text-[11.5px] tracking-[0.08em] text-[#2C2A29]/45 sm:flex-row">
          <span>© 2026 晨光焙煎所 Morning Sun Roastery. 保留所有權利。</span>
          <span>每一杯，都是對晨曦的禮讚。</span>
        </div>
      </div>
    </footer>
  );
}