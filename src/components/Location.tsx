import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpLeft,
  Check,
  Clock3,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { type AreaId, site } from "../config/site";
import { cn } from "../utils/cn";
import { Reveal, SectionHeading } from "./ui";

const mapEmbedUrl = "https://www.google.com/maps?q=1%20Sayed%20El%20Bakry%20Street%2C%20Mohammed%20Mazhar%2C%20Zamalek%2C%20Cairo&output=embed";
const generalWhatsapp = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("مرحباً، أريد الاستفسار عن خدمة مكافحة الحشرات وحجز معاينة في منطقتي.")}`;

const areaToQuoteId: Record<(typeof site.coverageAreas)[number], AreaId> = {
  الزمالك: "zamalek",
  المهندسين: "mohandessin",
  الدقي: "dokki",
  العجوزة: "agouza",
  "جاردن سيتي": "downtown",
  "وسط البلد": "downtown",
  المنيل: "other",
  المعادي: "maadi",
  "القاهرة الجديدة": "new-cairo",
};

export default function Location({ onQuoteArea }: { onQuoteArea: (id: AreaId) => void }) {
  const [activeArea, setActiveArea] = useState<(typeof site.coverageAreas)[number]>("الزمالك");
  const areaDetails: Record<string, string> = {
    الزمالك: "انطلاق مباشر من مقر الزمالك، مع أولوية تنسيق طلبات نفس اليوم حسب جدول الفرق.",
    المهندسين: "تغطية يومية للشقق والمكاتب والمطاعم، مع مواعيد طوارئ بحسب أقرب فريق متاح.",
    الدقي: "زيارات سكنية وتجارية منظمة، ويمكن تنسيق المعالجة في الوقت الأقل ازدحاماً للمكان.",
    العجوزة: "استجابة للمنازل والعيادات والمكاتب مع تأكيد الموعد ومسار الوصول قبل الزيارة.",
    "جاردن سيتي": "تغطية ضمن مسار وسط البلد؛ ننسق نقطة الوصول وتفاصيل العقار مسبقاً.",
    "وسط البلد": "مواعيد للمنازل والمنشآت مع مراعاة مواعيد التشغيل وسهولة وصول المعدات.",
    المنيل: "تغطية مجدولة ضمن القاهرة الكبرى، ويُؤكد أقرب موعد متاح عبر واتساب.",
    المعادي: "خدمة الشقق والفيلات والمطاعم بمواعيد منسقة على مسارات فرق القاهرة الكبرى.",
    "القاهرة الجديدة": "تغطية التجمع والقاهرة الجديدة بتنسيق مسبق لضمان وصول الفريق والمعدات المناسبة.",
  };

  return (
    <section id="location" className="relative scroll-mt-20 overflow-hidden bg-[#F7FAF8] py-24 sm:py-32">
      <div className="container-shell">
        <div className="grid items-start gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="قريبون منك، على مدار الساعة"
              title={<>مقرنا في الزمالك. <span className="text-emerald-600">وتغطيتنا أوسع.</span></>}
              description="فريق محلي يعرف طبيعة عقارات الزمالك والمناطق المجاورة، مع تنسيق واضح للوصول ومواعيد الزيارة في جميع أنحاء القاهرة الكبرى."
            />

            <Reveal delay={0.12} className="mt-8 rounded-[26px] border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#0B3B2E] text-emerald-300"><MapPin className="size-5" /></span>
                <div>
                  <div className="text-[10px] font-black text-emerald-700">المقر الرئيسي</div>
                  <address className="mt-2 not-italic text-base font-black leading-8 text-[#0B3B2E]">{site.address}</address>
                  <div className="mt-3 flex items-center gap-2 text-[11px] font-bold text-slate-500"><Clock3 className="size-4 text-emerald-600" />خدمة 24 ساعة</div>
                </div>
              </div>
              <div className="mt-6 grid gap-2 border-t border-emerald-950/[.08] pt-5 sm:grid-cols-3">
                <a href={site.mapUrl} target="_blank" rel="noreferrer" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0B3B2E] px-3 text-[11px] font-black text-white transition-colors hover:bg-[#10503e]">
                  <Navigation className="size-4" />الاتجاهات على خرائط جوجل
                </a>
                <a href={`tel:${site.phone}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-emerald-950/15 px-3 text-[11px] font-black text-[#0B3B2E] transition-colors hover:bg-emerald-50">
                  <Phone className="size-4" />اتصال فوري
                </a>
                <a href={generalWhatsapp} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#EA580C] px-3 text-[11px] font-black text-white transition-colors hover:bg-[#cf4d09]">
                  <MessageCircle className="size-4" />واتساب
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative min-h-[460px] overflow-hidden rounded-[32px] border border-emerald-950/10 bg-emerald-100 shadow-[0_25px_70px_rgba(11,59,46,.12)] lg:min-h-[610px]">
            <iframe
              title="موقع شركة مكافحة حشرات في الزمالك على خرائط جوجل"
              src={mapEmbedUrl}
              className="absolute inset-0 size-full border-0 grayscale-[.25] contrast-[.95]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-3 sm:inset-x-6 sm:top-6">
              <div className="rounded-full border border-white/40 bg-white/90 px-4 py-2.5 text-[11px] font-black text-[#0B3B2E] shadow-lg backdrop-blur-xl">الزمالك • القاهرة</div>
              <a href={site.mapUrl} target="_blank" rel="noreferrer" className="pointer-events-auto grid size-11 place-items-center rounded-full bg-[#0B3B2E] text-white shadow-lg transition-transform hover:scale-105" aria-label="فتح الموقع في خرائط جوجل"><ArrowUpLeft className="size-5" /></a>
            </div>
            <div className="pointer-events-none absolute inset-x-4 bottom-4 rounded-[22px] border border-white/40 bg-white/90 p-4 shadow-xl backdrop-blur-xl sm:inset-x-6 sm:bottom-6 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="relative flex size-3">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-3 rounded-full bg-emerald-600" />
                </span>
                <span className="text-xs font-black text-[#0B3B2E]">استقبال الطلبات متاح الآن</span>
                <span className="mr-auto hidden text-[10px] font-bold text-slate-500 sm:block">طوارئ ومعاينة فورية</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12 rounded-[30px] border border-emerald-950/[.08] bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center">
            <div className="shrink-0 lg:w-48">
              <div className="text-xs font-black text-[#0B3B2E]">مناطق التغطية</div>
              <p className="mt-2 text-[10px] font-semibold leading-5 text-slate-500">اختر منطقتك لمعرفة تفاصيل التنسيق</p>
            </div>
            <div className="flex flex-1 flex-wrap gap-2">
              {site.coverageAreas.map((area) => (
                <button
                  type="button"
                  key={area}
                  onClick={() => setActiveArea(area)}
                  aria-pressed={activeArea === area}
                  className={cn("inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-[11px] font-extrabold transition-all", activeArea === area ? "border-[#0B3B2E] bg-[#0B3B2E] text-white" : "border-slate-200 text-slate-600 hover:border-emerald-400 hover:text-emerald-800")}
                >
                  {activeArea === area && <Check className="size-3 text-emerald-300" />}
                  {area}
                </button>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={activeArea} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-emerald-950/[.07] pt-5 sm:flex-row sm:items-center">
              <p className="text-[11px] font-semibold leading-6 text-slate-600"><strong className="font-black text-[#0B3B2E]">{activeArea}: </strong>{areaDetails[activeArea]}</p>
              <button type="button" onClick={() => onQuoteArea(areaToQuoteId[activeArea])} className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-black text-emerald-700">احسب تسعيرة لهذه المنطقة<ArrowUpLeft className="size-4 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" /></button>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
