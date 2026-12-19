import { useEffect, useRef, useState } from "react";

/**
 * 進入視窗時淡入。
 * 預設（SSR／無 JS）內容就是完整可見的，只有掛載後才會先轉為「待進場」狀態，
 * 因此即使動畫沒執行，頁面內容也不會消失。
 */
export default function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [state, setState] = useState("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    setState("pending");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const motion =
    state === "pending"
      ? "translate-y-5 opacity-0"
      : state === "shown"
        ? "translate-y-0 opacity-100"
        : "opacity-100";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${motion} ${className}`}
    >
      {children}
    </div>
  );
}