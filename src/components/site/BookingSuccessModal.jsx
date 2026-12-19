import { useEffect } from "react";
import { Check, X } from "lucide-react";

export default function BookingSuccessModal({ open, summary, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2C2A29]/45 px-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-success-title"
      onClick={onClose}
    >
      <div
        className="modal-in relative w-full max-w-md rounded-[24px] bg-[#FAF8F5] p-8 text-center shadow-[0_40px_80px_-40px_rgba(44,42,41,0.6)] md:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#2C2A29]/50 transition-colors hover:bg-[#2C2A29]/5 hover:text-[#2C2A29]"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C87D4B]/15 text-[#A9642F]">
          <Check className="h-6 w-6" strokeWidth={2} />
        </span>

        <h3 id="booking-success-title" className="mt-6 font-heading text-2xl tracking-[0.02em]">
          預約成功
        </h3>
        <p className="mt-3 text-[14px] font-light leading-[1.85] text-[#2C2A29]/70">
          我們已收到您的預約，夥伴將於營業時間內以電話與您確認。
          <br />
          期待與您共享一杯晨光。
        </p>

        {summary && (
          <dl className="mt-7 space-y-2.5 rounded-[16px] border border-[#2C2A29]/10 bg-white/60 p-5 text-left text-[13px]">
            <div className="flex justify-between gap-4">
              <dt className="text-[#2C2A29]/50">姓名</dt>
              <dd>{summary.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#2C2A29]/50">日期</dt>
              <dd>{summary.date}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#2C2A29]/50">人數</dt>
              <dd>{summary.guests} 位</dd>
            </div>
          </dl>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-7 w-full rounded-[8px] bg-[#2C2A29] py-3.5 text-[13px] tracking-[0.2em] text-[#FAF8F5] transition-colors duration-300 hover:bg-[#C87D4B]"
        >
          好的，謝謝
        </button>
      </div>
    </div>
  );
}