import { useState } from "react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";

const categories = [
  { key: "all", label: "全部" },
  { key: "pour", label: "手沖單品" },
  { key: "espresso", label: "義式咖啡" },
  { key: "dessert", label: "手作甜點" },
];

const items = [
  {
    name: "衣索比亞 耶加雪菲",
    category: "pour",
    note: "柑橘、白花香與蜂蜜尾韻",
    price: "NT$ 220",
    src: "https://media.base44.com/images/public/6b2265e1e0a0c87b44053a9d/1e6573f83befd13a027b0211045387d0_generated_f1ce0865.png",
    alt: "手沖耶加雪菲咖啡與細口壺注水",
  },
  {
    name: "巴拿馬 藝伎 翡翠莊園",
    category: "pour",
    note: "茉莉、水蜜桃與紅糖甜感",
    price: "NT$ 450",
    src: "https://media.base44.com/images/public/6b2265e1e0a0c87b44053a9d/3bd5de7c325f4f6a17abd8a56696457a_generated_1796f5ea.png",
    alt: "玻璃杯中的單品黑咖啡與咖啡櫻桃",
  },
  {
    name: "晨光拿鐵",
    category: "espresso",
    note: "中深焙配方，堅果與可可，綿密奶泡",
    price: "NT$ 160",
    src: "https://media.base44.com/images/public/6b2265e1e0a0c87b44053a9d/13f1fecc1bdf6ee775871ed8b3dae304_generated_02922402.png",
    alt: "陶杯中的拿鐵拉花",
  },
  {
    name: "短笛咖啡 Piccolo",
    category: "espresso",
    note: "濃縮與少量牛奶，風味集中而乾淨",
    price: "NT$ 140",
    src: "https://media.base44.com/images/public/6b2265e1e0a0c87b44053a9d/2ccc6101d1fd75dc02a66142bf024744_generated_712e914c.png",
    alt: "小玻璃杯中的短笛咖啡",
  },
  {
    name: "手作焦糖烤布蕾",
    category: "dessert",
    note: "現烤脆糖，香草籽與焦糖微苦",
    price: "NT$ 150",
    src: "https://media.base44.com/images/public/6b2265e1e0a0c87b44053a9d/ef5b8a779a1daeff405edb657096b9d3_generated_762a638e.png",
    alt: "日式焦糖烤布蕾",
  },
  {
    name: "巴斯克乳酪蛋糕",
    category: "dessert",
    note: "焦香外皮，中心濃郁綿滑",
    price: "NT$ 180",
    src: "https://media.base44.com/images/public/6b2265e1e0a0c87b44053a9d/d19f3df621ef2799fa85a76c7e999a9f_generated_5d0d7440.png",
    alt: "巴斯克乳酪蛋糕切片",
  },
];

export default function MenuShowcase() {
  const [active, setActive] = useState("all");
  const visible = items.filter((item) => active === "all" || item.category === active);

  return (
    <section id="menu" className="scroll-mt-24 bg-[#F3EFE9] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="flex flex-col items-center text-center">
          <span className="text-[10px] uppercase tracking-[0.42em] text-[#C87D4B] md:text-[11px]">
            Menu
          </span>
          <h2 className="mt-4 font-heading text-[1.75rem] leading-[1.3] tracking-[0.01em] md:text-[2.5rem]">
            精選菜單
          </h2>
          <p className="mt-4 max-w-md text-[14px] font-light leading-[1.9] text-[#2C2A29]/70 md:text-[15px]">
            每日豆單略有不同，以現場黑板為準。所有品項皆可內用或外帶。
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-9 flex flex-wrap justify-center gap-2 md:mt-12 md:gap-3">
          {categories.map((category) => {
            const isActive = active === category.key;
            return (
              <button
                key={category.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(category.key)}
                className={`rounded-full border px-5 py-2 text-[12px] tracking-[0.16em] transition-all duration-300 md:text-[13px] ${
                  isActive
                    ? "border-[#C87D4B] bg-[#C87D4B] text-[#FAF8F5]"
                    : "border-[#2C2A29]/15 bg-transparent text-[#2C2A29]/65 hover:border-[#C87D4B]/60 hover:text-[#8F5327]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-14 md:gap-6 lg:grid-cols-3">
          {visible.map((item, i) => (
            <article
              key={item.name}
              style={{ animationDelay: `${i * 70}ms` }}
              className="menu-item group overflow-hidden rounded-[20px] border border-[#2C2A29]/10 bg-[#FAF8F5] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_56px_-36px_rgba(44,42,41,0.55)]"
            >
              <div className="overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-[1.04]"
                  fittingType="fill"
                />
              </div>
              <div className="p-6 md:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-heading text-[17px] tracking-[0.02em] md:text-[19px]">
                    {item.name}
                  </h3>
                  <span className="whitespace-nowrap text-[13px] font-medium tracking-[0.06em] text-[#A9642F] md:text-[14px]">
                    {item.price}
                  </span>
                </div>
                <div className="mt-4 h-px w-full bg-[#2C2A29]/10" />
                <p className="mt-4 text-[13.5px] font-light leading-[1.8] text-[#2C2A29]/65">
                  {item.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}