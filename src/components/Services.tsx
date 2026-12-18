import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  BedDouble,
  Bug,
  Check,
  Clock3,
  FileCheck2,
  Footprints,
  Network,
  Rat,
  ShieldCheck,
  Wind,
} from "lucide-react";
import { type PestId, site } from "../config/site";
import { Reveal, SectionHeading } from "./ui";

const icons = {
  cockroaches: Bug,
  bedbugs: BedDouble,
  ants: Network,
  rodents: Rat,
  reptiles: Footprints,
  flying: Wind,
};

export default function Services({ onSelect }: { onSelect: (id: PestId) => void }) {
  const reducedMotion = useReducedMotion();
  return (
    <section id="services" className="relative scroll-mt-20 overflow-hidden bg-[#F7FAF8] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 fine-grid opacity-40" />
      <div className="container-shell relative">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="برامج متخصصة، ليست وصفة واحدة للجميع"
            title={<>خدمات إبادة مصممة <span className="text-emerald-600">لطبيعة الإصابة</span></>}
            description="نحدد المادة وطريقة التطبيق ومدة المتابعة بعد فهم المشكلة. اختر الخدمة لتنتقل مباشرة إلى تسعيرتك مع تحديد نوع الإصابة تلقائياً."
          />
          <Reveal delay={0.15} className="shrink-0">
            <div className="flex items-center gap-3 text-xs font-extrabold text-[#0B3B2E]">
              <span className="grid size-11 place-items-center rounded-full border border-emerald-900/10 bg-white shadow-sm"><ShieldCheck className="size-5 text-emerald-600" /></span>
              <span className="max-w-40 leading-6">خيارات آمنة للمنازل والمنشآت الحساسة</span>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {site.services.map((service, index) => {
            const Icon = icons[service.id];
            return (
              <motion.article
                key={service.id}
                initial={reducedMotion ? false : { opacity: 0, y: 55, rotateX: 7 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.75, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex min-h-[400px] flex-col overflow-hidden rounded-[28px] border border-emerald-950/[.08] bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-emerald-700/20 hover:shadow-[0_24px_65px_rgba(11,59,46,.12)] sm:p-7"
              >
                <div className="absolute -left-16 -top-16 size-40 rounded-full bg-emerald-50 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-[18px] bg-[#0B3B2E] text-emerald-300 shadow-lg shadow-emerald-950/10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="size-6" />
                  </span>
                  <span className="font-mono text-xs font-bold tracking-widest text-emerald-900/25">0{index + 1}</span>
                </div>
                <h3 className="relative mt-7 text-[19px] font-black leading-8 tracking-tight text-[#0B3B2E]">{service.title}</h3>
                <p className="relative mt-3 text-[13px] font-medium leading-7 text-slate-500">{service.description}</p>
                <div className="relative mt-5 space-y-2.5 border-t border-emerald-950/[.07] pt-5">
                  <div className="flex items-center gap-2 text-[11px] font-bold text-slate-600">
                    <Clock3 className="size-3.5 text-emerald-600" />
                    مدة الزيارة التقريبية: {service.visitDuration}
                  </div>
                  <div className="flex items-start gap-2 text-[11px] font-bold leading-5 text-slate-600">
                    <FileCheck2 className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                    {service.assurance}
                  </div>
                </div>
                <div className="relative mt-auto pt-6">
                  <div className="mb-4 flex items-center gap-2 text-[10px] font-bold text-emerald-700">
                    <Check className="size-3.5" />
                    يبدأ النطاق الاسترشادي من {new Intl.NumberFormat("ar-EG").format(service.price.min)} {site.currency}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelect(service.id)}
                    className="group/button flex w-full items-center justify-between rounded-full border border-[#0B3B2E]/15 px-5 py-3.5 text-xs font-black text-[#0B3B2E] transition-all hover:border-[#0B3B2E] hover:bg-[#0B3B2E] hover:text-white"
                  >
                    اطلب تسعيرة للخدمة
                    <ArrowLeft className="size-4 transition-transform group-hover/button:-translate-x-1" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        <Reveal className="mt-6 overflow-hidden rounded-[28px] bg-[#0B3B2E] text-white" delay={0.15}>
          <div className="relative flex flex-col items-start justify-between gap-6 p-7 sm:p-9 lg:flex-row lg:items-center">
            <div className="absolute inset-0 emerald-lines opacity-30" />
            <div className="relative flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-emerald-300"><FileCheck2 className="size-6" /></span>
              <div>
                <h3 className="text-lg font-black sm:text-xl">تحتاج برنامج وقاية دورياً لمنشأتك؟</h3>
                <p className="mt-2 max-w-2xl text-xs font-medium leading-6 text-white/60 sm:text-sm">زيارات منتظمة هادئة بدون تعطيل العمل، سجل متابعة ومحطات مؤمّنة وتقارير بالملاحظات الوقائية.</p>
              </div>
            </div>
            <button type="button" onClick={() => onSelect("flying")} className="group relative inline-flex shrink-0 items-center gap-3 rounded-full bg-emerald-400 px-6 py-3.5 text-xs font-black text-[#0B3B2E] transition-colors hover:bg-emerald-300">
              اطلب خطة لمنشأتك
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
