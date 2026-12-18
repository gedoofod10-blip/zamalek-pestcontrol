import {
  AnimatePresence,
  type MotionValue,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, Check, FileCheck2, ScanSearch, ShieldCheck } from "lucide-react";
import { useRef, useState } from "react";
import { site } from "../config/site";
import { cn } from "../utils/cn";
import { SafeImage } from "./ui";

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(site.process.length - 1, Math.floor(value * site.process.length));
    setActive(next);
  });

  const jumpToScene = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const available = section.offsetHeight - window.innerHeight;
    const targetProgress = index / site.process.length + 0.035;
    window.scrollTo({ top: sectionTop + available * targetProgress, behavior: reducedMotion ? "auto" : "smooth" });
  };

  if (reducedMotion) {
    return (
      <section id="process" ref={sectionRef} className="scroll-mt-20 bg-[#062b21] py-24 text-white">
        <div className="container-shell">
          <ProcessHeader />
          <div className="mt-12 grid gap-6">
            {site.process.map((scene) => (
              <article key={scene.number} className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
                <SafeImage src={scene.image} alt={scene.alt} className="h-72 w-full object-cover" loading="lazy" />
                <div className="p-7">
                  <div className="text-xs font-black text-emerald-300">{scene.number} — {scene.eyebrow}</div>
                  <h3 className="mt-4 text-2xl font-black leading-10">{scene.title}</h3>
                  <p className="mt-4 text-sm font-medium leading-8 text-white/65">{scene.description}</p>
                  <p className="mt-5 text-xs font-bold text-emerald-200">{scene.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const current = site.process[active];

  return (
    <section id="process" ref={sectionRef} className="relative h-[330svh] scroll-mt-0 bg-[#062b21] text-white">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          {site.process.map((scene, index) => (
            <ProcessScene key={scene.number} progress={scrollYProgress} index={index} image={scene.image} alt={scene.alt} />
          ))}
        </div>
        <div className="absolute inset-0 bg-[#062b21]/35" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#031d16]/95 via-[#031d16]/60 to-[#031d16]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#031d16]/95 via-transparent to-[#031d16]/60" />
        <div className="noise pointer-events-none absolute inset-0 opacity-[.08]" />

        <div className="container-shell relative flex h-full flex-col pb-8 pt-28 sm:pb-10 sm:pt-32">
          <ProcessHeader compact active={active} />

          <div className="mt-auto grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-[780px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, y: 70, clipPath: "inset(0 0 35% 0)" }}
                  animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                  exit={{ opacity: 0, y: -35, clipPath: "inset(35% 0 0 0)" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-4 flex items-center gap-3 text-[11px] font-black text-emerald-300 sm:text-xs">
                    <span className="font-mono text-sm">{current.number}</span>
                    <span className="h-px w-8 bg-emerald-300/50" />
                    {current.eyebrow}
                  </div>
                  <h3 className="text-balance text-[clamp(2rem,4.8vw,4.8rem)] font-black leading-[1.2] tracking-[-0.04em]">{current.title}</h3>
                  <p className="mt-5 max-w-2xl text-[13px] font-medium leading-7 text-white/65 sm:text-base sm:leading-8">{current.description}</p>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-[10px] font-bold text-emerald-100 backdrop-blur-xl sm:text-xs">
                    <Check className="size-4 text-emerald-300" />
                    {current.detail}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-end justify-between gap-5 lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, scale: 0.75, filter: "blur(12px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 1.1, filter: "blur(12px)" }}
                  transition={{ duration: 0.5 }}
                  className="pointer-events-none hidden select-none font-mono text-[90px] font-bold leading-none tracking-[-.12em] text-white/10 sm:block sm:text-[130px] lg:text-[180px]"
                  aria-hidden="true"
                >
                  {current.number}
                </motion.div>
              </AnimatePresence>
              <div className="flex gap-2 lg:mt-5 lg:justify-end">
                {site.process.map((scene, index) => (
                  <button
                    key={scene.number}
                    type="button"
                    onClick={() => jumpToScene(index)}
                    aria-label={`الانتقال إلى ${scene.title}`}
                    aria-current={active === index ? "step" : undefined}
                    className={cn("h-1.5 rounded-full transition-all duration-500", active === index ? "w-12 bg-emerald-300" : "w-5 bg-white/25 hover:bg-white/50")}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute left-5 top-1/2 hidden h-44 w-px -translate-y-1/2 overflow-hidden bg-white/15 xl:block">
          <motion.div style={{ scaleY: progressScale }} className="h-full w-full origin-top bg-emerald-300" />
        </div>
        <div className="absolute bottom-8 left-8 hidden items-center gap-2 text-[10px] font-bold text-white/40 xl:flex">
          <ArrowDown className="size-3.5 animate-bounce" />
          التمرير يحرّك مراحل الخطة
        </div>
      </div>
    </section>
  );
}

function ProcessScene({ progress, index, image, alt }: { progress: MotionValue<number>; index: number; image: string; alt: string }) {
  const ranges = [
    { opacityInput: [0, 0.25, 0.335], opacityOutput: [1, 1, 0], revealInput: [0, 1], revealOutput: ["inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] },
    { opacityInput: [0.25, 0.34, 0.58, 0.67], opacityOutput: [0, 1, 1, 0], revealInput: [0.25, 0.4], revealOutput: ["inset(0% 0% 0% 100%)", "inset(0% 0% 0% 0%)"] },
    { opacityInput: [0.58, 0.68, 1], opacityOutput: [0, 1, 1], revealInput: [0.58, 0.74], revealOutput: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] },
  ][index];
  const opacity = useTransform(progress, ranges.opacityInput, ranges.opacityOutput);
  const clipPath = useTransform(progress, ranges.revealInput, ranges.revealOutput);
  const scale = useTransform(progress, [0, 1], [1.02 + index * 0.03, 1.15 + index * 0.02]);

  return (
    <motion.div style={{ opacity, clipPath }} className="absolute inset-0">
      <motion.div style={{ scale }} className="absolute inset-0">
        <SafeImage src={image} alt={alt} className="size-full object-cover" loading={index === 0 ? "eager" : "lazy"} />
      </motion.div>
    </motion.div>
  );
}

function ProcessHeader({ compact = false, active = 0 }: { compact?: boolean; active?: number }) {
  return (
    <div className={cn("flex items-start justify-between gap-5", compact && "border-b border-white/10 pb-5")}>
      <div>
        <div className="mb-2 flex items-center gap-2 text-[10px] font-black text-emerald-300 sm:text-xs">
          <ScanSearch className="size-4" />
          خطة العمل • من الفحص إلى الاطمئنان
        </div>
        {!compact && <h2 className="text-3xl font-black sm:text-5xl">ثلاث مراحل. معالجة محسوبة.</h2>}
        {compact && <h2 className="sr-only">خطة العمل: من الفحص إلى المعالجة والمتابعة</h2>}
        {compact && <div className="text-xs font-bold text-white/50">المرحلة {active + 1} من {site.process.length}</div>}
      </div>
      <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-black/10 px-4 py-2 text-[10px] font-bold text-white/60 backdrop-blur-md sm:flex">
        {active === 0 ? <ScanSearch className="size-4 text-emerald-300" /> : active === 1 ? <ShieldCheck className="size-4 text-emerald-300" /> : <FileCheck2 className="size-4 text-emerald-300" />}
        تشخيص • تنفيذ • متابعة
      </div>
    </div>
  );
}
