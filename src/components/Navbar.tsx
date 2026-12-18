import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowLeft, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "../config/site";
import { cn } from "../utils/cn";
import { Brand } from "./ui";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => scrollY.on("change", (value) => setScrolled(value > 24)), [scrollY]);
  useEffect(() => {
    const closeOnWideScreen = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("resize", closeOnWideScreen);
    return () => window.removeEventListener("resize", closeOnWideScreen);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <div
        className={cn(
          "mx-auto max-w-[1480px] rounded-[22px] border transition-all duration-500",
          scrolled || open
            ? "border-emerald-950/10 bg-white/90 shadow-[0_16px_60px_rgba(11,59,46,.10)] backdrop-blur-2xl"
            : "border-white/60 bg-white/65 backdrop-blur-xl",
        )}
      >
        <div className="flex h-[72px] items-center justify-between gap-4 px-4 sm:px-6">
          <Brand />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="التنقل الرئيسي">
            {site.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-3 text-[13px] font-bold text-slate-600 transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-emerald-600 after:transition-transform hover:text-[#0B3B2E] hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phone}`}
              aria-label={`اتصال فوري على ${site.phoneDisplay}`}
              className="grid size-11 place-items-center rounded-full border border-emerald-950/10 text-[#0B3B2E] transition-colors hover:bg-emerald-50 lg:hidden"
            >
              <Phone className="size-4" />
            </a>
            <a
              href="#quote"
              className="group hidden h-11 items-center gap-3 rounded-full bg-[#0B3B2E] px-5 text-[13px] font-extrabold text-white shadow-lg shadow-emerald-950/15 transition-all hover:bg-[#10503e] sm:inline-flex"
            >
              احصل على تسعيرة فورية
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              className="grid size-11 place-items-center rounded-full border border-emerald-950/10 text-[#0B3B2E] lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <nav className="grid gap-1 border-t border-emerald-950/5 p-4" aria-label="التنقل على الهاتف">
                {site.navigation.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045 }}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-extrabold text-[#0B3B2E] hover:bg-emerald-50"
                  >
                    {item.label}
                    <ArrowLeft className="size-4 text-emerald-600" />
                  </motion.a>
                ))}
                <a
                  href="#quote"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-[#EA580C] px-5 py-4 text-sm font-black text-white"
                >
                  احصل على تسعيرة فورية
                  <ArrowLeft className="size-4" />
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
