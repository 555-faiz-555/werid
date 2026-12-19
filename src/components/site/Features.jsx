import { Flame, Sprout, Coffee } from "lucide-react";
import Reveal from "@/components/site/Reveal";

const features = [
  {
    icon: Flame,
    title: "自家烘焙",
    text: "每週兩次小批次烘焙，從曲線到排氣都親手記錄。只為讓每一支豆子，都在最適合它的甜度上落點。",
  },
  {
    icon: Sprout,
    title: "單一產區莊園豆",
    text: "直接與產區莊園合作，選擇衣索比亞、巴拿馬與哥倫比亞的微批次豆，風味透明、來源清楚。",
  },
  {
    icon: Coffee,
    title: "手沖體驗課程",
    text: "週末限定的小班課程，從研磨粒徑、水溫到注水節奏，帶你找到屬於自己的那一杯。",
  },
];

export default function Features() {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="max-w-2xl">
          <span className="text-[10px] uppercase tracking-[0.42em] text-[#C87D4B] md:text-[11px]">
            About Us
          </span>
          <h2 className="mt-4 font-heading text-[1.75rem] leading-[1.3] tracking-[0.01em] md:text-[2.5rem]">
            把時間，慢慢烘進豆子裡
          </h2>
          <p className="mt-5 text-[15px] font-light leading-[1.9] text-[#2C2A29]/70 md:text-[16px]">
            晨光焙煎所相信，一杯好咖啡不需要太多裝飾。我們只留下三件最重要的事：烘焙、產地與手感。
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-3 md:gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={i * 110}>
                <article className="group h-full rounded-[20px] border border-[#2C2A29]/10 bg-white/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#C87D4B]/40 hover:bg-white/90 hover:shadow-[0_24px_50px_-32px_rgba(44,42,41,0.5)] md:p-9">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C87D4B]/12 text-[#B06A38] transition-colors duration-500 group-hover:bg-[#C87D4B] group-hover:text-[#FAF8F5]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-7 font-heading text-xl tracking-[0.02em] md:text-[1.4rem]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-[14px] font-light leading-[1.9] text-[#2C2A29]/70 md:text-[15px]">
                    {feature.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}