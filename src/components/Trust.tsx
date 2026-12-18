import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Clock3,
  FileCheck2,
  Phone,
  SearchCheck,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { site } from "../config/site";
import { Reveal, SectionHeading } from "./ui";

const pillarIcons = {
  shield: ShieldCheck,
  search: SearchCheck,
  file: FileCheck2,
  clock: Clock3,
};

export default function Trust() {
  const reducedMotion = useReducedMotion();
  return (
    <section id="why-us" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="لماذا تثق بنا بيوت القاهرة الراقية؟"
              title={<>الحماية الحقيقية <span className="text-emerald-600">في التفاصيل</span></>}
              description="ليس المطلوب رائحة قوية أو كمية رش أكبر؛ المطلوب تشخيص صحيح، مادة مناسبة، وتنفيذ يحترم صحة البيت وخصوصيته."
            />
            <Reveal delay={0.15} className="mt-8 overflow-hidden rounded-[28px] bg-[#F7FAF8] p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <div className="text-5xl font-black tracking-tighter text-[#0B3B2E]">{site.rating}</div>
                <div>
                  <div className="flex gap-1" aria-label={`تقييم ${site.rating} من 5`}>
                    {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-4 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="mt-2 text-[10px] font-bold leading-5 text-slate-500">تقييمات عملاء الزمالك والقاهرة<br />على خرائط جوجل</p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-emerald-950/10 pt-5">
                <a href={`tel:${site.phone}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0B3B2E] text-xs font-black text-white transition-colors hover:bg-[#10503e]"><Phone className="size-4" />تحدث معنا</a>
                <a href="#quote" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-emerald-900/15 text-xs font-black text-[#0B3B2E] transition-colors hover:bg-white">احسب تسعيرتك<ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /></a>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {site.pillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.icon];
              return (
                <motion.article
                  key={pillar.title}
                  initial={reducedMotion ? false : { opacity: 0, y: 60, scale: 0.96 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
                  className="group rounded-[28px] border border-emerald-950/[.08] bg-white p-6 transition-all duration-500 hover:border-emerald-500/30 hover:bg-[#F7FAF8] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 transition-all duration-500 group-hover:bg-[#0B3B2E] group-hover:text-emerald-300"><Icon className="size-5" /></span>
                    <span className="font-mono text-[11px] font-bold text-slate-300">0{index + 1}</span>
                  </div>
                  <h3 className="mt-7 text-lg font-black leading-8 text-[#0B3B2E]">{pillar.title}</h3>
                  <p className="mt-3 text-[12px] font-medium leading-7 text-slate-500">{pillar.description}</p>
                </motion.article>
              );
            })}

            <Reveal className="sm:col-span-2" delay={0.1}>
              <div className="overflow-hidden rounded-[28px] border border-emerald-950/10">
                <div className="grid sm:grid-cols-2">
                  <div className="bg-[#F7FAF8] p-6 sm:p-7">
                    <div className="mb-5 flex items-center gap-2 text-xs font-black text-slate-400"><X className="size-4" />الرش العشوائي</div>
                    <ul className="space-y-3 text-[11px] font-semibold text-slate-500">
                      <li>معالجة السطح الظاهر فقط</li>
                      <li>رائحة وفوضى بلا داعٍ</li>
                      <li>لا متابعة لمصدر الإصابة</li>
                    </ul>
                  </div>
                  <div className="bg-emerald-50 p-6 sm:p-7">
                    <div className="mb-5 flex items-center gap-2 text-xs font-black text-[#0B3B2E]"><Check className="size-4 text-emerald-600" />بروتوكولنا المستهدف</div>
                    <ul className="space-y-3 text-[11px] font-bold text-[#0B3B2E]/75">
                      <li>تحديد العش والمسارات ونقاط الدخول</li>
                      <li>أقل قدر مناسب من التدخل</li>
                      <li>تعليمات وضمان ومتابعة واضحة</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
