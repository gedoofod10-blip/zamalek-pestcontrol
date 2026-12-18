import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Clock3, MessageCircle, Minus, Phone, Plus } from "lucide-react";
import { useState } from "react";
import { site } from "../config/site";
import { Reveal, SectionHeading } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="container-shell grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="قبل أن تحجز"
            title={<>إجابات واضحة، <span className="text-emerald-600">بلا مبالغة.</span></>}
            description="كل ما تحتاج معرفته عن أمان المواد، مغادرة المنزل، الضمان، وصول الفريق والسعر."
          />
          <Reveal delay={0.12} className="mt-8 rounded-[26px] bg-[#0B3B2E] p-6 text-white sm:p-7">
            <MessageCircle className="size-7 text-emerald-300" />
            <h3 className="mt-5 text-lg font-black">لديك سؤال عن حالة مختلفة؟</h3>
            <p className="mt-3 text-xs font-medium leading-7 text-white/60">صِف لنا ما تلاحظه ونوع المكان. سنخبرك بالخطوة المناسبة بدلاً من ترشيح معالجة عامة.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href="#quote" className="group inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-3 text-[11px] font-black text-[#0B3B2E]">جهّز طلبك<ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /></a>
              <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[11px] font-black text-white hover:bg-white/10"><Phone className="size-3.5" />{site.phoneDisplay}</a>
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-[10px] font-bold text-white/45"><Clock3 className="size-3.5 text-emerald-300" />رد وتنسيق الطوارئ على مدار 24 ساعة</div>
          </Reveal>
        </div>

        <div className="divide-y divide-emerald-950/10 border-y border-emerald-950/10">
          {site.faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={faq.question} delay={index * 0.04} y={24}>
                <div>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="group flex w-full items-center gap-4 py-6 text-right sm:gap-6 sm:py-7"
                  >
                    <span className="font-mono text-[10px] font-bold text-emerald-600/60">0{index + 1}</span>
                    <span className="flex-1 text-[15px] font-black leading-7 text-[#0B3B2E] transition-colors group-hover:text-emerald-700 sm:text-lg">{faq.question}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0, backgroundColor: isOpen ? "#0B3B2E" : "#F0F7F3", color: isOpen ? "#A7F3D0" : "#0B3B2E" }} className="grid size-10 shrink-0 place-items-center rounded-full">
                      {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.25 } }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-7 pl-14 pr-8 text-[13px] font-medium leading-8 text-slate-500 sm:pr-10 sm:text-sm">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
