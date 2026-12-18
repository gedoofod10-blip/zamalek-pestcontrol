import { ArrowUp, ArrowUpLeft, Clock3, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { site } from "../config/site";
import { Brand } from "./ui";

const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("مرحباً، أريد الاستفسار عن خدمات مكافحة الحشرات في الزمالك والقاهرة الكبرى.")}`;

export default function Footer() {
  return (
    <>
      <footer id="contact" className="relative overflow-hidden bg-[#062b21] pb-28 pt-16 text-white sm:pt-20 md:pb-8">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[500px] rounded-full bg-emerald-400/[.06] blur-[100px]" />
        <div className="container-shell relative">
          <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.15fr_.85fr_.85fr] lg:gap-16">
            <div>
              <Brand light />
              <h2 className="mt-7 max-w-md text-2xl font-black leading-10 tracking-tight sm:text-3xl">بيت نظيف يستحق حماية هادئة، آمنة، ومحسوبة.</h2>
              <p className="mt-4 max-w-md text-xs font-medium leading-7 text-white/50">خدمة مكافحة الحشرات والقوارض للمنازل والمنشآت في الزمالك والقاهرة الكبرى، بفحص متخصص ومواد معتمدة وضمان مكتوب.</p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[.06] px-4 py-2 text-[10px] font-bold text-emerald-200"><ShieldCheck className="size-4" />آمن على الأطفال والحيوانات الأليفة</div>
            </div>
            <div>
              <h3 className="text-xs font-black text-emerald-300">بيانات التواصل</h3>
              <ul className="mt-6 space-y-5 text-[12px] font-semibold leading-7 text-white/60">
                <li className="flex items-start gap-3"><MapPin className="mt-1 size-4 shrink-0 text-emerald-300" /><address className="not-italic">{site.address}</address></li>
                <li className="flex items-start gap-3"><Clock3 className="mt-1 size-4 shrink-0 text-emerald-300" />{site.hours}</li>
                <li><a href={`tel:${site.phone}`} className="flex items-center gap-3 transition-colors hover:text-white"><Phone className="size-4 text-emerald-300" /><span dir="ltr">{site.phoneDisplay}</span></a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-black text-emerald-300">روابط سريعة</h3>
              <nav className="mt-5 grid gap-1" aria-label="روابط الفوتر">
                {site.navigation.map((item) => (
                  <a key={item.href} href={item.href} className="group flex items-center justify-between border-b border-white/[.06] py-3 text-[12px] font-bold text-white/55 transition-colors hover:text-white">{item.label}<ArrowUpLeft className="size-3.5 opacity-0 transition-all group-hover:-translate-x-1 group-hover:opacity-100" /></a>
                ))}
                <a href="#faq" className="group flex items-center justify-between border-b border-white/[.06] py-3 text-[12px] font-bold text-white/55 transition-colors hover:text-white">الأسئلة الشائعة<ArrowUpLeft className="size-3.5 opacity-0 transition-all group-hover:-translate-x-1 group-hover:opacity-100" /></a>
              </nav>
            </div>
          </div>
          <div className="flex flex-col gap-4 py-6 text-[10px] font-semibold text-white/35 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.</p>
            <div className="flex items-center gap-5">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-emerald-300">واتساب</a>
              <a href={site.mapUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-emerald-300">موقعنا على الخريطة</a>
              <a href="#home" aria-label="العودة إلى أعلى الصفحة" className="grid size-9 place-items-center rounded-full border border-white/10 text-white/60 transition-colors hover:bg-white/10 hover:text-white"><ArrowUp className="size-4" /></a>
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-[1.15fr_.85fr] gap-2 rounded-[22px] border border-white/30 bg-white/90 p-2 shadow-[0_16px_60px_rgba(6,43,33,.25)] backdrop-blur-2xl md:hidden">
        <a href="#quote" className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#EA580C] px-3 text-[12px] font-black text-white"><MessageCircle className="size-4" />تسعيرة واتساب فورية</a>
        <a href={`tel:${site.phone}`} className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#0B3B2E] px-3 text-[12px] font-black text-white"><Phone className="size-4" />اتصال 24 ساعة</a>
      </div>
    </>
  );
}
