import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  Check,
  Clock3,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { useRef } from "react";
import { site } from "../config/site";
import { SafeImage } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 120]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, reducedMotion ? 1 : 1.16]);
  const mediaClip = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion
      ? ["inset(0% 0% 0% 0% round 32px)", "inset(0% 0% 0% 0% round 32px)"]
      : ["inset(0% 0% 0% 0% round 32px)", "inset(9% 7% 9% 7% round 110px)"],
  );
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reducedMotion ? 1 : 0.15]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#F7FAF8] pb-14 pt-28 sm:pt-32 lg:flex lg:items-center lg:pb-16 lg:pt-28"
    >
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
      <motion.div
        aria-hidden="true"
        className="absolute -right-40 top-24 size-[520px] rounded-full bg-emerald-200/30 blur-[100px]"
        animate={reducedMotion ? undefined : { x: [0, -35, 0], y: [0, 25, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -left-32 bottom-0 size-[420px] rounded-full bg-teal-100/60 blur-[100px]"
        animate={reducedMotion ? undefined : { x: [0, 45, 0], y: [0, -20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-shell relative z-10 grid items-center gap-12 lg:grid-cols-[1.02fr_.98fr] lg:gap-14 xl:gap-20">
        <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease }}
            className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-800/10 bg-white/80 px-3.5 py-2.5 text-[11px] font-extrabold text-[#0B3B2E] shadow-sm backdrop-blur-xl sm:gap-3 sm:px-4 sm:text-xs"
          >
            <Star className="size-4 shrink-0 fill-amber-400 text-amber-400" />
            <span>تقييم {site.rating} في الزمالك</span>
            <span className="h-3 w-px bg-emerald-900/15" />
            <span className="hidden sm:inline">خدمة 24 ساعة</span>
            <span className="hidden h-3 w-px bg-emerald-900/15 sm:block" />
            <span>مبيدات آمنة بدون رائحة</span>
          </motion.div>

          <h1 className="max-w-[760px] text-balance text-[clamp(2.55rem,5.25vw,5.45rem)] font-black leading-[1.18] tracking-[-0.052em] text-[#0B3B2E]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={reducedMotion ? false : { y: "110%", rotate: 2 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.35, ease }}
              >
                إبادة نهائية وآمنة
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={reducedMotion ? false : { y: "110%", rotate: 2 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.47, ease }}
              >
                للحشرات والقوارض
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2 text-emerald-600">
              <motion.span
                className="block"
                initial={reducedMotion ? false : { y: "110%", rotate: 2 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.59, ease }}
              >
                بدون رائحة وبدون مغادرة المنزل
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.78, ease }}
            className="mt-6 max-w-[690px] text-[15px] font-medium leading-8 text-slate-600 sm:text-[17px] sm:leading-9"
          >
            حلول متخصصة ومنظمة للشقق الراقية، الفيلات، المطاعم، والمكاتب في{" "}
            <strong className="font-extrabold text-[#0B3B2E]">الزمالك والمهندسين والدقي والقاهرة الكبرى</strong>{" "}
            بمواد ألمانية معتمدة آمنة تماماً على الأطفال وكبار السن والحيوانات الأليفة مع ضمان مكتوب.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.9, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#quote"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#EA580C] px-7 text-sm font-black text-white shadow-[0_14px_35px_rgba(234,88,12,.24)] transition-all hover:-translate-y-1 hover:bg-[#cf4d09] hover:shadow-[0_18px_45px_rgba(234,88,12,.3)]"
            >
              احسب تسعيرة مكانك الآن
              <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1" />
            </a>
            <a
              href={`tel:${site.phone}`}
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#0B3B2E]/15 bg-white/80 px-7 text-sm font-black text-[#0B3B2E] backdrop-blur-md transition-all hover:-translate-y-1 hover:border-[#0B3B2E]/30 hover:bg-white"
            >
              <Phone className="size-4" />
              اتصال فوري 24 ساعة
            </a>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.05 }}
            className="mt-9 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-emerald-950/10 pt-6 sm:grid-cols-4 lg:max-w-[740px]"
          >
            {site.trustStrip.map((item) => (
              <div key={item} className="flex items-start gap-2 text-[11px] font-extrabold leading-5 text-[#0B3B2E]/75 sm:text-xs">
                <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                {item}
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.92, x: -50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.35, ease }}
          style={{ y: mediaY, clipPath: mediaClip }}
          className="relative mx-auto h-[430px] w-full max-w-[680px] sm:h-[540px] lg:h-[min(70vh,720px)] lg:max-w-none"
        >
          <motion.div style={{ scale: mediaScale }} className="absolute inset-0 overflow-hidden">
            <SafeImage
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90"
              alt="شقة حديثة راقية ونظيفة في القاهرة"
              className="size-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062b21]/65 via-transparent to-white/5" />
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 sm:inset-x-7 sm:bottom-7">
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="max-w-[270px] rounded-[22px] border border-white/25 bg-white/90 p-4 shadow-2xl backdrop-blur-xl sm:p-5"
            >
              <div className="flex items-center gap-2 text-[11px] font-extrabold text-emerald-700">
                <ShieldCheck className="size-4" />
                بروتوكول حماية منزلي
              </div>
              <p className="mt-2 text-sm font-black leading-6 text-[#0B3B2E] sm:text-base">
                تشخيص أولاً. معالجة موضعية. متابعة مكتوبة.
              </p>
            </motion.div>
            <div className="hidden size-20 place-items-center rounded-full border border-white/25 bg-[#0B3B2E]/75 text-white backdrop-blur-xl sm:grid">
              <Sparkles className="size-6 text-emerald-300" />
            </div>
          </div>
          <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-white/25 bg-[#062b21]/55 px-3.5 py-2 text-[11px] font-bold text-white backdrop-blur-xl sm:right-7 sm:top-7">
            <Clock3 className="size-3.5 text-emerald-300" />
            فرق الطوارئ متاحة الآن
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#quote"
        aria-label="انتقل إلى حاسبة التسعيرة"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-bold text-[#0B3B2E]/45 xl:flex"
      >
        مرّر لاكتشاف خطتك
        <ArrowDown className="size-3.5 animate-bounce" />
      </motion.a>
    </section>
  );
}
