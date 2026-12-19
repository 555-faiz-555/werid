import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import BookingSuccessModal from "@/components/site/BookingSuccessModal";
import { createBooking } from "@/lib/server-fns";

const initialForm = { name: "", phone: "", date: "", guests: "2", note: "" };

const info = [
  { icon: Clock, label: "營業時間", value: "週一 – 週日 09:00 – 18:00（週三公休）" },
  { icon: MapPin, label: "門市地址", value: "台北市大安區青田街 12 巷 8 號" },
  { icon: Navigation, label: "交通方式", value: "捷運東門站 3 號出口，步行約 6 分鐘" },
  { icon: Phone, label: "訂位專線", value: "02-2345-6789" },
];

export default function Booking() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(null);
  const [minDate, setMinDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const submitBooking = useServerFn(createBooking);

  // 今天日期只在瀏覽器端計算，避免伺服器與用戶端渲染不一致
  useEffect(() => {
    const today = new Date();
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
      today.getDate()
    ).padStart(2, "0")}`;
    setMinDate(iso);
  }, []);

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "請填寫姓名（至少 2 個字）";
    if (!/^[0-9+\-\s()]{8,15}$/.test(form.phone.trim())) next.phone = "請填寫正確的聯絡電話";
    if (!form.date) next.date = "請選擇預約日期";
    else if (minDate && form.date < minDate) next.date = "預約日期不可早於今天";
    if (!form.guests) next.guests = "請選擇人數";
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await submitBooking({
        data: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          date: form.date,
          guests: Number(form.guests),
          note: form.note.trim(),
        },
      });
      setSuccess({
        name: form.name.trim(),
        date: form.date,
        guests: form.guests,
      });
      setForm(initialForm);
    } catch (error) {
      setSubmitError("送出時發生問題，請稍後再試或直接來電訂位。");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    "w-full border-0 border-b border-[#2C2A29]/25 bg-transparent px-0 py-3 text-[15px] text-[#2C2A29] placeholder:text-[#2C2A29]/35 focus:border-[#C87D4B] focus:outline-none focus:ring-0 transition-colors duration-300";

  return (
    <section
      id="location"
      className="scroll-mt-24 bg-[#F3EFE9] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto grid max-w-[1280px] gap-12 md:grid-cols-2 md:gap-20">
        <Reveal>
          <span className="text-[10px] uppercase tracking-[0.42em] text-[#C87D4B] md:text-[11px]">
            Visit &amp; Booking
          </span>
          <h2 className="mt-4 font-heading text-[1.75rem] leading-[1.3] tracking-[0.01em] md:text-[2.5rem]">
            預約您的晨光
          </h2>
          <p className="mt-5 max-w-md text-[14px] font-light leading-[1.9] text-[#2C2A29]/70 md:text-[15px]">
            座位有限，建議提前一日預約。若需包場或課程諮詢，歡迎直接來電，我們會為你保留最安靜的角落。
          </p>

          <dl className="mt-10 space-y-6">
            {info.map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label} className="flex gap-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2C2A29]/12 text-[#A9642F]">
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.24em] text-[#2C2A29]/45">
                      {row.label}
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] leading-[1.7] text-[#2C2A29]/85">
                      {row.value}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </Reveal>

        <Reveal delay={120}>
          <form
            id="booking"
            onSubmit={handleSubmit}
            noValidate
            className="scroll-mt-24 rounded-[24px] border border-[#2C2A29]/10 bg-[#FAF8F5] p-7 md:p-10"
          >
            <h3 className="font-heading text-xl tracking-[0.02em] md:text-[1.4rem]">線上訂位</h3>
            <p className="mt-2 text-[13px] font-light text-[#2C2A29]/55">
              填寫以下資訊，我們將盡快與您聯繫。
            </p>

            <div className="mt-7 space-y-6">
              <div>
                <label htmlFor="name" className="text-[12px] tracking-[0.16em] text-[#2C2A29]/60">
                  姓名
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="王小明"
                  className={`mt-1 ${fieldClass}`}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1.5 text-[12px] text-[#B4552B]">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="text-[12px] tracking-[0.16em] text-[#2C2A29]/60">
                  電話
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="0912 345 678"
                  className={`mt-1 ${fieldClass}`}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && <p className="mt-1.5 text-[12px] text-[#B4552B]">{errors.phone}</p>}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="date" className="text-[12px] tracking-[0.16em] text-[#2C2A29]/60">
                    預約日期
                  </label>
                  <input
                    id="date"
                    type="date"
                    min={minDate || undefined}
                    value={form.date}
                    onChange={update("date")}
                    className={`mt-1 ${fieldClass}`}
                    aria-invalid={Boolean(errors.date)}
                  />
                  {errors.date && <p className="mt-1.5 text-[12px] text-[#B4552B]">{errors.date}</p>}
                </div>

                <div>
                  <label
                    htmlFor="guests"
                    className="text-[12px] tracking-[0.16em] text-[#2C2A29]/60"
                  >
                    人數
                  </label>
                  <select
                    id="guests"
                    value={form.guests}
                    onChange={update("guests")}
                    className={`mt-1 ${fieldClass}`}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={String(n)}>
                        {n} 位
                      </option>
                    ))}
                  </select>
                  {errors.guests && (
                    <p className="mt-1.5 text-[12px] text-[#B4552B]">{errors.guests}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="note" className="text-[12px] tracking-[0.16em] text-[#2C2A29]/60">
                  備註（選填）
                </label>
                <textarea
                  id="note"
                  rows={3}
                  value={form.note}
                  onChange={update("note")}
                  placeholder="例如：需要靠窗座位、慶生、過敏原需求"
                  className={`mt-1 resize-none ${fieldClass}`}
                />
              </div>
            </div>

            {submitError && (
              <p className="mt-6 text-[12px] leading-relaxed text-[#B4552B]">{submitError}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-8 w-full rounded-[8px] bg-[#2C2A29] py-4 text-[13px] tracking-[0.24em] text-[#FAF8F5] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C87D4B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C87D4B] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-[#2C2A29]"
            >
              {submitting ? "送出中…" : "送出預約"}
            </button>
          </form>
        </Reveal>
      </div>

      <BookingSuccessModal
        open={Boolean(success)}
        summary={success}
        onClose={() => setSuccess(null)}
      />
    </section>
  );
}