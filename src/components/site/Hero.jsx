import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";

const HEADLINE = "晨曦甦醒，香氣漫延";

const gallery = [
  {
    src: "https://media.base44.com/images/public/6b2265e1e0a0c87b44053a9d/986084c92a5463c899ff01baf6232c7a_generated_f16cd4d2.png",
    alt: "焙煎所內剛烘好的咖啡豆與烘豆機",
  },
  {
    src: "https://media.base44.com/images/public/6b2265e1e0a0c87b44053a9d/cab37d8014cc8c4239dfbbfebf0acdae_generated_fdc8e624.png",
    alt: "麻布袋中新鮮的咖啡生豆",
  },
  {
    src: "https://media.base44.com/images/public/6b2265e1e0a0c87b44053a9d/596504e3ca4e92cbc9390b8e123f5805_generated_363a6d50.png",
    alt: "咖啡師以細口壺注水的手部特寫",
  },
];

export default function Hero() {
  let letterIndex = 0;

  return (
    <section
      aria-label="首頁主視覺"
      className="relative overflow-hidden bg-[#FAF8F5] pb-0 pt-28 md:pt-36"
    >
      {/* 大尺寸背景影像 + 半透明米白遮罩，確保文字清晰可讀 */}
      <div className="absolute inset-0">
        <Image
          src="https://media.base44.com/images/public/6b2265e1e0a0c87b44053a9d/6671580ddb9866e8a7a8d76f2ccb03b8_generated_9f9a9079.png"
          alt="晨光焙煎所的店內空間，晨光從窗邊灑落"
          className="h-full w-full"
          fittingType="fill"
        />
        <div className="absolute inset-0 bg-[#FAF8F5]/78" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/55 via-transparent to-[#FAF8F5]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="hero-rise text-[10px] uppercase tracking-[0.42em] text-[#C87D4B] md:text-[11px]">
            Morning Sun Roastery · Taipei
          </span>

          <h1 className="hero-rise hero-rise-1 mt-6 max-w-[900px] font-heading text-[2.4rem] font-normal leading-[1.16] tracking-[0.01em] md:text-[3.4rem] lg:text-[4.2rem]">
            {Array.from(HEADLINE).map((char, i) => {
              if (char === " " || char === "，" || char === "。") {
                return <span key={i}>{char}</span>;
              }
              const index = letterIndex++;
              return (
                <span key={i} className="hero-letter" style={{ "--i": index }}>
                  {char}
                </span>
              );
            })}
          </h1>

          <p className="hero-rise hero-rise-2 mt-6 max-w-[460px] text-[15px] font-light leading-[1.85] tracking-[0.02em] text-[#2C2A29]/75 md:text-[17px]">
            職人手工烘焙，每一杯都是與自然的深情對話。
            <br className="hidden sm:block" />
            我們在台北的巷弄裡，為你留下一段緩慢而明亮的早晨。
          </p>

          <div className="hero-rise hero-rise-3 mt-9 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <a
              href="#menu"
              className="group inline-flex h-12 items-stretch overflow-hidden rounded-[6px] border border-[#2C2A29] bg-[#C87D4B] text-[#2C2A29] transition-colors duration-300 hover:border-[#2C2A29] hover:bg-[#2C2A29] hover:text-[#FAF8F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2C2A29]"
            >
              <span className="flex items-center px-5 text-[13px] font-medium tracking-[0.24em]">
                瀏覽菜單
              </span>
              <span aria-hidden="true" className="w-px self-stretch bg-current opacity-30" />
              <span aria-hidden="true" className="flex w-12 items-center justify-center">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href="#booking"
              className="inline-flex h-12 items-center rounded-[6px] border border-[#2C2A29]/30 px-6 text-[13px] font-medium tracking-[0.24em] text-[#2C2A29] transition-colors duration-300 hover:border-[#C87D4B] hover:bg-[#C87D4B]/10 hover:text-[#8F5327] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C87D4B]"
            >
              線上訂位
            </a>
          </div>
        </div>

        {/* 三張照片帶：中間一張向下錯位，底部裁切出血 */}
        <div className="mt-12 grid h-[280px] grid-cols-3 gap-3 overflow-hidden sm:h-[360px] md:mt-14 md:gap-4 lg:h-[430px]">
          {gallery.map((photo, i) => (
            <figure
              key={photo.src}
              className={`m-0 overflow-hidden rounded-t-[14px] bg-[#2C2A29] ${
                i === 1 ? "md:translate-y-14" : ""
              }`}
            >
              <div className="h-[calc(100%+7rem)] w-full">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full"
                  fittingType="fill"
                  focalPointY={0.25}
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}