import { motion, useReducedMotion } from "framer-motion";
import type { ImgHTMLAttributes, ReactNode } from "react";
import { ArrowUpLeft, Leaf, ShieldCheck } from "lucide-react";
import { site } from "../config/site";
import { cn } from "../utils/cn";

const FALLBACK_IMAGE = "/clean-home-fallback.svg";

export function SafeImage({
  className,
  alt,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      {...props}
      alt={alt}
      className={className}
      onError={(event) => {
        const image = event.currentTarget;
        image.onerror = null;
        if (!image.src.endsWith(FALLBACK_IMAGE)) image.src = FALLBACK_IMAGE;
      }}
    />
  );
}

export function Brand({
  light = false,
  compact = false,
}: {
  light?: boolean;
  compact?: boolean;
}) {
  return (
    <a
      href="#home"
      aria-label="العودة إلى الرئيسية"
      className="group flex min-w-0 items-center gap-3"
    >
      <span
        className={cn(
          "relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-[15px] border transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105",
          light
            ? "border-white/20 bg-white/10 text-emerald-300"
            : "border-emerald-900/10 bg-[#0B3B2E] text-emerald-300 shadow-[0_8px_24px_rgba(11,59,46,.16)]",
        )}
      >
        <svg viewBox="0 0 44 48" className="size-8" aria-hidden="true">
          <path
            d="M22 3.5 38 9v12.2c0 10.7-6.5 19.2-16 23.3C12.5 40.4 6 31.9 6 21.2V9l16-5.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <path
            d="M13.5 26.5c8.7.4 14-4.5 16.8-13.2 2 10.4-2.3 18.1-12.9 18.1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 33c1.8-6.6 6.1-10.9 12.8-14.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="min-w-0 leading-none">
          <span
            className={cn(
              "block truncate text-[15px] font-black tracking-tight sm:text-base",
              light ? "text-white" : "text-[#0B3B2E]",
            )}
          >
            {site.shortName}
          </span>
          <span
            className={cn(
              "mt-2 block truncate text-[10px] font-semibold sm:text-[11px]",
              light ? "text-white/55" : "text-[#0B3B2E]/55",
            )}
          >
            {site.descriptor}
          </span>
        </span>
      )}
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "right",
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "right" | "center";
  light?: boolean;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
      )}
    >
      <div
        className={cn(
          "mb-5 flex items-center gap-3 text-xs font-extrabold tracking-wide",
          align === "center" && "justify-center",
          light ? "text-emerald-300" : "text-emerald-700",
        )}
      >
        <span className={cn("h-px w-8", light ? "bg-emerald-300/50" : "bg-emerald-700/30")} />
        {eyebrow}
      </div>
      <h2
        className={cn(
          "text-balance text-[clamp(2rem,4.4vw,4rem)] font-black leading-[1.25] tracking-[-0.035em]",
          light ? "text-white" : "text-[#0B3B2E]",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base font-medium leading-8 sm:text-lg",
            align === "center" && "mx-auto",
            light ? "text-white/65" : "text-slate-600",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 42,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y, clipPath: "inset(0 0 18% 0)" }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-extrabold text-[#0B3B2E]",
        className,
      )}
    >
      {children}
      <ArrowUpLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
    </a>
  );
}

export function SafetyNote({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-800/10 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900">
      <ShieldCheck className="size-4 text-emerald-600" />
      {children}
    </span>
  );
}

export function LeafMark({ className }: { className?: string }) {
  return <Leaf className={className} aria-hidden="true" />;
}
