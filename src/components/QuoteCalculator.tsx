import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Bug,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  Footprints,
  Home,
  Info,
  MapPin,
  Maximize2,
  MessageCircle,
  Network,
  Phone,
  Rat,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Wind,
} from "lucide-react";
import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  type AreaId,
  type PestId,
  type PropertyId,
  type SizeId,
  type TimingId,
  getArea,
  getProperty,
  getService,
  getSize,
  getTiming,
  site,
} from "../config/site";
import { cn } from "../utils/cn";
import { Reveal, SectionHeading } from "./ui";

const pestIcons = {
  cockroaches: Bug,
  bedbugs: BedDouble,
  ants: Network,
  rodents: Rat,
  reptiles: Footprints,
  flying: Wind,
};

const propertyIcons = {
  apartment: Building2,
  villa: Home,
  office: Building2,
  restaurant: UtensilsCrossed,
};

const stepLabels = ["نوع الإصابة", "نوع المكان", "المساحة", "المنطقة", "التواصل"];
const round50 = (value: number) => Math.round(value / 50) * 50;
const formatPrice = (value: number) => new Intl.NumberFormat("ar-EG").format(value);

export interface QuotePreset {
  id?: PestId;
  area?: AreaId;
  key: number;
}

export default function QuoteCalculator({ preset }: { preset: QuotePreset | null }) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [pests, setPests] = useState<PestId[]>([]);
  const [property, setProperty] = useState<PropertyId | null>(null);
  const [size, setSize] = useState<SizeId | null>(null);
  const [area, setArea] = useState<AreaId | null>(null);
  const [timing, setTiming] = useState<TimingId>("emergency");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("صباحاً (9 – 12)");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotion();
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!preset) return;
    if (preset.id) {
      setPests([preset.id]);
      setStep(2);
    } else if (preset.area) {
      setArea(preset.area);
      setStep(1);
    }
    setDirection(1);
    setErrors({});
  }, [preset]);

  useEffect(
    () => () => {
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
    },
    [],
  );

  const selectedServices = useMemo(
    () => pests.map((id) => getService(id)).filter(Boolean),
    [pests],
  );
  const primaryService = selectedServices[0];

  const estimate = useMemo(() => {
    if (!pests.length || !property || !size) return null;
    const services = pests
      .map((id) => getService(id))
      .filter((service): service is NonNullable<typeof service> => Boolean(service))
      .sort((a, b) => b.price.min - a.price.min);
    const [main, ...additional] = services;
    const combinedMin = main.price.min + additional.reduce((sum, item) => sum + item.price.min * 0.45, 0);
    const combinedMax = main.price.max + additional.reduce((sum, item) => sum + item.price.max * 0.45, 0);
    const propertyMultiplier = getProperty(property)?.multiplier ?? 1;
    const sizeMultiplier = getSize(size)?.multiplier ?? 1;
    const multiplier = propertyMultiplier * sizeMultiplier;
    return {
      min: round50(combinedMin * multiplier),
      max: round50(combinedMax * multiplier),
    };
  }, [pests, property, size]);

  const timingLabel = useMemo(() => {
    const base = getTiming(timing)?.label ?? "";
    if (timing !== "scheduled") return base;
    return `${base}${date ? ` — ${date}` : ""} — ${timeSlot}`;
  }, [timing, date, timeSlot]);

  const message = useMemo(() => {
    const selectedPestText = selectedServices.map((service) => `• ${service?.quoteLabel}`).join("\n") || "لم يُحدد";
    const estimateText = estimate
      ? `${formatPrice(estimate.min)} – ${formatPrice(estimate.max)} ${site.currency} (نطاق استرشادي غير ملزم)`
      : "يُحسب بعد استكمال البيانات";
    return [
      "مرحباً، أريد تسعيرة وحجز معاينة من موقع شركة مكافحة حشرات — الزمالك والقاهرة الكبرى.",
      "",
      "تفاصيل الطلب:",
      `نوع الحشرة أو المشكلة:\n${selectedPestText}`,
      `نوع المكان: ${property ? getProperty(property)?.label : "لم يُحدد"}`,
      `المساحة التقريبية: ${size ? getSize(size)?.label : "لم تُحدد"}`,
      `المنطقة: ${area ? getArea(area)?.label : "لم تُحدد"}`,
      `توقيت الزيارة المفضل: ${timingLabel}`,
      "",
      "بيانات التواصل:",
      `الاسم: ${name.trim() || "لم يُكتب"}`,
      `رقم الموبايل: ${phone.trim() || "لم يُكتب"}`,
      `النطاق الاسترشادي على الموقع: ${estimateText}`,
      "",
      "برجاء تأكيد السعر النهائي وخصم عملاء الموقع وأقرب موعد متاح. شكراً.",
    ].join("\n");
  }, [selectedServices, property, size, area, timingLabel, name, phone, estimate]);

  const showNotice = (text: string) => {
    setNotice(text);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 5500);
  };

  const validateStep = (targetStep: number) => {
    const nextErrors: Record<string, string> = {};
    if (targetStep === 1 && pests.length === 0) nextErrors.pests = "اختر نوع الإصابة، ويمكنك اختيار أكثر من نوع.";
    if (targetStep === 2 && !property) nextErrors.property = "اختر نوع المكان لحساب المعالجة المناسبة.";
    if (targetStep === 3 && !size) nextErrors.size = "اختر المساحة التقريبية للمكان.";
    if (targetStep === 4 && !area) nextErrors.area = "اختر المنطقة لنتمكن من تنسيق الفريق.";
    if (targetStep === 5) {
      if (name.trim().length < 2) nextErrors.name = "اكتب الاسم الذي نتواصل معك به.";
      const normalizedPhone = phone.replace(/[\s()+-]/g, "");
      if (!/^(?:01[0125]\d{8}|201[0125]\d{8})$/.test(normalizedPhone)) {
        nextErrors.phone = "اكتب رقم موبايل مصري صحيح، مثال: 01012345678.";
      }
      if (timing === "scheduled" && !date) nextErrors.date = "اختر يوم الزيارة المفضل.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setDirection(1);
    setStep((current) => Math.min(5, current + 1));
  };

  const goBack = () => {
    setDirection(-1);
    setErrors({});
    setStep((current) => Math.max(1, current - 1));
  };

  const goToStep = (target: number) => {
    setDirection(target > step ? 1 : -1);
    setErrors({});
    setStep(target);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!pests.length || !property || !size || !area) {
      const missingStep = !pests.length ? 1 : !property ? 2 : !size ? 3 : 4;
      setStep(missingStep);
      validateStep(missingStep);
      showNotice("راجع البيانات الناقصة قبل تجهيز رسالة واتساب.");
      return;
    }
    if (!validateStep(5)) return;
    const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
    const link = document.createElement("a");
    link.href = whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
    showNotice("تم تجهيز رسالتك. أكمل الإرسال بنفسك في نافذة واتساب لإتمام الطلب.");
  };

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showNotice("تعذر النسخ التلقائي. يمكنك إرسال الطلب مباشرة عبر واتساب.");
    }
  };

  const today = new Date();
  const minimumDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];

  return (
    <section id="quote" className="relative scroll-mt-20 overflow-hidden bg-white py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-24 size-[500px] rounded-full bg-emerald-50/70 blur-[120px]" />
      <div className="container-shell relative">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="تسعيرة ذكية • بدون التزام"
            title={<>نموذج التسعيرة الفورية <span className="text-emerald-600">وحجز المعاينة</span></>}
            description="خمس خطوات قصيرة تكفي لتجهيز طلب واضح. السعر المعروض نطاق استرشادي محسوب من اختياراتك، ونؤكد التفاصيل والموعد معك مباشرة على واتساب."
          />
          <Reveal delay={0.15} className="flex items-center gap-3 rounded-2xl border border-emerald-900/10 bg-[#F7FAF8] px-4 py-3">
            <span className="grid size-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
              <Clock3 className="size-5" />
            </span>
            <div>
              <div className="text-xs font-black text-[#0B3B2E]">متوسط إكمال النموذج</div>
              <div className="mt-1 text-[11px] font-semibold text-slate-500">أقل من دقيقة • متاح 24 ساعة</div>
            </div>
          </Reveal>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.42fr_.78fr] xl:gap-8">
          <Reveal className="overflow-hidden rounded-[28px] border border-emerald-950/10 bg-white shadow-[0_25px_80px_rgba(11,59,46,.09)] sm:rounded-[36px]">
            <div className="border-b border-emerald-950/[.07] bg-[#F7FAF8]/80 px-5 pb-0 pt-5 sm:px-8 sm:pt-7">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="text-xs font-black text-[#0B3B2E] sm:text-sm">طلب معاينة جديد</div>
                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500">
                  <span className="font-black text-emerald-700">{String(step).padStart(2, "0")}</span>
                  <span>/ 05</span>
                </div>
              </div>
              <div className="flex gap-1 overflow-x-auto pb-0" aria-label="خطوات التسعيرة">
                {stepLabels.map((label, index) => {
                  const itemStep = index + 1;
                  const active = itemStep === step;
                  const complete = itemStep < step;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => goToStep(itemStep)}
                      className={cn(
                        "group relative min-w-fit flex-1 whitespace-nowrap px-2 pb-4 pt-1 text-[10px] font-extrabold transition-colors sm:text-[11px]",
                        active ? "text-[#0B3B2E]" : complete ? "text-emerald-600" : "text-slate-400 hover:text-slate-600",
                      )}
                      aria-current={active ? "step" : undefined}
                    >
                      <span className="mb-1.5 flex items-center justify-center gap-1.5 sm:justify-start">
                        {complete && <Check className="size-3" />}
                        {label}
                      </span>
                      <span className={cn("absolute inset-x-0 bottom-0 h-[3px] rounded-t-full transition-all", active ? "bg-[#EA580C]" : complete ? "bg-emerald-500" : "bg-transparent")} />
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={submit} noValidate>
              <div className="min-h-[510px] px-5 py-7 sm:px-8 sm:py-9">
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.div
                    key={step}
                    custom={direction}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: direction * 36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: direction * -28 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {step === 1 && (
                      <fieldset>
                        <StepTitle number="01" title="ما نوع الحشرة أو المشكلة؟" note="اختر كل ما ينطبق — دمج المعالجات في زيارة واحدة يقلل التكلفة التقديرية." />
                        <div className="mt-7 grid gap-3 sm:grid-cols-2">
                          {site.services.map((service) => {
                            const Icon = pestIcons[service.id];
                            const selected = pests.includes(service.id);
                            return (
                              <button
                                type="button"
                                key={service.id}
                                onClick={() => {
                                  setPests((current) => selected ? current.filter((id) => id !== service.id) : [...current, service.id]);
                                  setErrors((current) => ({ ...current, pests: "" }));
                                }}
                                aria-pressed={selected}
                                className={cn(
                                  "group flex min-h-[86px] items-center gap-3 rounded-2xl border p-4 text-right transition-all duration-300",
                                  selected
                                    ? "border-emerald-600 bg-emerald-50 shadow-[0_8px_25px_rgba(16,185,129,.10)]"
                                    : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50/30",
                                )}
                              >
                                <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl transition-colors", selected ? "bg-[#0B3B2E] text-emerald-300" : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-emerald-700")}>
                                  <Icon className="size-5" />
                                </span>
                                <span className="flex-1 text-[12px] font-extrabold leading-6 text-[#0B3B2E] sm:text-[13px]">{service.quoteLabel}</span>
                                <span className={cn("grid size-5 shrink-0 place-items-center rounded-full border", selected ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 text-transparent")}>
                                  <Check className="size-3" strokeWidth={3} />
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <FieldError message={errors.pests} />
                      </fieldset>
                    )}

                    {step === 2 && (
                      <fieldset>
                        <StepTitle number="02" title="ما نوع المكان؟" note="لكل مكان بروتوكول مختلف في حماية الأسطح ومواضع المعالجة وزمن التنفيذ." />
                        <div className="mt-7 grid gap-3 sm:grid-cols-2">
                          {site.propertyTypes.map((item) => {
                            const Icon = propertyIcons[item.id];
                            const selected = property === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => { setProperty(item.id); setErrors({}); }}
                                className={cn(
                                  "relative min-h-[150px] overflow-hidden rounded-[22px] border p-5 text-right transition-all duration-300",
                                  selected ? "border-[#0B3B2E] bg-[#0B3B2E] text-white shadow-xl shadow-emerald-950/15" : "border-slate-200 bg-white hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg",
                                )}
                              >
                                <div className="flex items-start justify-between">
                                  <span className={cn("grid size-12 place-items-center rounded-2xl", selected ? "bg-white/10 text-emerald-300" : "bg-emerald-50 text-emerald-700")}>
                                    <Icon className="size-6" />
                                  </span>
                                  <span className={cn("grid size-6 place-items-center rounded-full border", selected ? "border-emerald-400 bg-emerald-400 text-[#0B3B2E]" : "border-slate-200 text-transparent")}>
                                    <Check className="size-3.5" strokeWidth={3} />
                                  </span>
                                </div>
                                <div className={cn("mt-5 text-sm font-black", selected ? "text-white" : "text-[#0B3B2E]")}>{item.label}</div>
                                <p className={cn("mt-1.5 text-[11px] font-semibold leading-5", selected ? "text-white/60" : "text-slate-500")}>{item.description}</p>
                              </button>
                            );
                          })}
                        </div>
                        <FieldError message={errors.property} />
                      </fieldset>
                    )}

                    {step === 3 && (
                      <fieldset>
                        <StepTitle number="03" title="ما المساحة التقريبية؟" note="لا تحتاج قياساً دقيقاً. اختر النطاق الأقرب، وسنراجع التفاصيل قبل تأكيد السعر." />
                        <div className="mt-8 grid gap-4">
                          {site.sizeOptions.map((item, index) => {
                            const selected = size === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => { setSize(item.id); setErrors({}); }}
                                className={cn(
                                  "flex min-h-[88px] items-center gap-4 rounded-[22px] border p-4 text-right transition-all sm:p-5",
                                  selected ? "border-emerald-600 bg-emerald-50" : "border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30",
                                )}
                              >
                                <span className={cn("grid size-12 place-items-center rounded-2xl", selected ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500")}>
                                  <Maximize2 className="size-5" />
                                </span>
                                <span className="flex-1">
                                  <span className="block text-base font-black text-[#0B3B2E] sm:text-lg">{item.label}</span>
                                  <span className="mt-1 block text-[11px] font-semibold text-slate-500">
                                    {index === 0 ? "شقق ومكاتب مدمجة" : index === 1 ? "شقق واسعة ودوبلكس ومقرات عمل" : "فيلات ومساحات تجارية متعددة المناطق"}
                                  </span>
                                </span>
                                <span className={cn("grid size-6 place-items-center rounded-full border", selected ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 text-transparent")}>
                                  <Check className="size-3.5" strokeWidth={3} />
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <FieldError message={errors.size} />
                      </fieldset>
                    )}

                    {step === 4 && (
                      <fieldset>
                        <StepTitle number="04" title="في أي منطقة يقع المكان؟" note="نغطي الزمالك والقاهرة الكبرى. سنؤكد أقرب مسار للفريق قبل اعتماد الموعد." />
                        <div className="mt-7 flex flex-wrap gap-2.5">
                          {site.areas.map((item) => {
                            const selected = area === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => { setArea(item.id); setErrors({}); }}
                                className={cn(
                                  "inline-flex min-h-12 items-center gap-2 rounded-full border px-4 text-xs font-extrabold transition-all sm:px-5 sm:text-[13px]",
                                  selected ? "border-[#0B3B2E] bg-[#0B3B2E] text-white shadow-lg shadow-emerald-950/10" : "border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-800",
                                )}
                              >
                                <MapPin className={cn("size-4", selected ? "text-emerald-300" : "text-emerald-600")} />
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                        <AnimatePresence>
                          {area && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className="mt-7 flex items-start gap-3 rounded-2xl bg-[#F7FAF8] p-4 text-xs font-bold leading-6 text-[#0B3B2E]"
                            >
                              <Clock3 className="mt-1 size-4 shrink-0 text-emerald-600" />
                              {getArea(area)?.response}
                            </motion.div>
                          )}
                        </AnimatePresence>
                        <FieldError message={errors.area} />
                      </fieldset>
                    )}

                    {step === 5 && (
                      <fieldset>
                        <StepTitle number="05" title="كيف نتواصل معك؟" note="لن تُرسل بياناتك إلى أي خادم من الموقع؛ تُستخدم فقط لتكوين رسالة واتساب التي تراجعها قبل الإرسال." />
                        <div className="mt-7 grid gap-5 sm:grid-cols-2">
                          <label className="block">
                            <span className="mb-2 block text-xs font-extrabold text-[#0B3B2E]">الاسم</span>
                            <input
                              value={name}
                              onChange={(event) => { setName(event.target.value); setErrors((current) => ({ ...current, name: "" })); }}
                              autoComplete="name"
                              placeholder="مثال: أحمد محمود"
                              className={cn("h-14 w-full rounded-2xl border bg-white px-4 text-sm font-bold text-[#0B3B2E] outline-none transition-all placeholder:font-medium placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10", errors.name ? "border-red-400" : "border-slate-200")}
                            />
                            <FieldError message={errors.name} />
                          </label>
                          <label className="block">
                            <span className="mb-2 block text-xs font-extrabold text-[#0B3B2E]">رقم الموبايل</span>
                            <input
                              value={phone}
                              onChange={(event) => { setPhone(event.target.value); setErrors((current) => ({ ...current, phone: "" })); }}
                              type="tel"
                              inputMode="tel"
                              dir="ltr"
                              autoComplete="tel"
                              placeholder="010 1234 5678"
                              className={cn("h-14 w-full rounded-2xl border bg-white px-4 text-left text-sm font-bold text-[#0B3B2E] outline-none transition-all placeholder:font-medium placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10", errors.phone ? "border-red-400" : "border-slate-200")}
                            />
                            <FieldError message={errors.phone} />
                          </label>
                        </div>
                        <div className="mt-6">
                          <span className="mb-3 block text-xs font-extrabold text-[#0B3B2E]">توقيت الزيارة المفضل</span>
                          <div className="grid gap-2 sm:grid-cols-3">
                            {site.timings.map((item) => {
                              const selected = timing === item.id;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() => { setTiming(item.id); setErrors((current) => ({ ...current, date: "" })); }}
                                  className={cn("rounded-2xl border p-3.5 text-right transition-all", selected ? "border-emerald-600 bg-emerald-50" : "border-slate-200 hover:border-emerald-300")}
                                >
                                  <span className="flex items-center gap-2 text-xs font-black text-[#0B3B2E]">
                                    <CalendarCheck className={cn("size-4", selected ? "text-emerald-600" : "text-slate-400")} />
                                    {item.label}
                                  </span>
                                  <span className="mt-1.5 block text-[10px] font-semibold leading-4 text-slate-500">{item.note}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        <AnimatePresence initial={false}>
                          {timing === "scheduled" && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-5 grid gap-4 rounded-2xl bg-[#F7FAF8] p-4 sm:grid-cols-2">
                                <label>
                                  <span className="mb-2 block text-[11px] font-extrabold text-[#0B3B2E]">يوم الزيارة</span>
                                  <input
                                    type="date"
                                    min={minimumDate}
                                    value={date}
                                    onChange={(event) => { setDate(event.target.value); setErrors((current) => ({ ...current, date: "" })); }}
                                    className={cn("h-12 w-full rounded-xl border bg-white px-3 text-xs font-bold text-[#0B3B2E] outline-none focus:border-emerald-500", errors.date ? "border-red-400" : "border-slate-200")}
                                  />
                                  <FieldError message={errors.date} />
                                </label>
                                <label>
                                  <span className="mb-2 block text-[11px] font-extrabold text-[#0B3B2E]">الفترة المناسبة</span>
                                  <select value={timeSlot} onChange={(event) => setTimeSlot(event.target.value)} className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-[#0B3B2E] outline-none focus:border-emerald-500">
                                    <option>صباحاً (9 – 12)</option>
                                    <option>ظهراً (12 – 3)</option>
                                    <option>عصراً (3 – 6)</option>
                                    <option>مساءً (6 – 9)</option>
                                  </select>
                                </label>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </fieldset>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-emerald-950/[.07] bg-slate-50/50 px-5 py-4 sm:px-8 sm:py-5">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={step === 1}
                  className="inline-flex h-12 items-center gap-2 rounded-full px-3 text-xs font-black text-slate-500 transition-colors hover:text-[#0B3B2E] disabled:pointer-events-none disabled:opacity-0 sm:px-5"
                >
                  <ArrowRight className="size-4" />
                  السابق
                </button>
                {step < 5 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#0B3B2E] px-6 text-xs font-black text-white shadow-lg shadow-emerald-950/15 transition-all hover:bg-[#10503e] sm:px-8 sm:text-sm"
                  >
                    التالي
                    <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#EA580C] px-4 text-[11px] font-black text-white shadow-lg shadow-orange-600/20 transition-all hover:bg-[#cf4d09] sm:px-6 sm:text-[13px]"
                  >
                    <MessageCircle className="size-4 shrink-0" />
                    إرسال الطلب والحصول على السعر عبر واتساب
                  </button>
                )}
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.12} className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[28px] bg-[#0B3B2E] text-white shadow-[0_25px_70px_rgba(11,59,46,.18)] sm:rounded-[32px]">
              <div className="relative overflow-hidden border-b border-white/10 p-6 sm:p-7">
                <div className="absolute -left-12 -top-12 size-40 rounded-full bg-emerald-400/10 blur-3xl" />
                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-bold text-emerald-300">ملخصك المباشر</div>
                    <h3 className="mt-2 text-xl font-black">المعالجة المقترحة</h3>
                  </div>
                  <span className="grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-emerald-300">
                    <Sparkles className="size-5" />
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div key={primaryService?.id ?? "empty"} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                    {primaryService ? (
                      <>
                        <div className="text-sm font-black text-white">{primaryService.shortLabel}</div>
                        <p className="mt-3 text-[12px] font-medium leading-7 text-white/65">{primaryService.treatment}</p>
                        {selectedServices.length > 1 && (
                          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] font-bold leading-5 text-emerald-200">
                            + دمج معالجة {selectedServices.slice(1).map((service) => service?.shortLabel).join("، ")} في البرنامج
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-white/15 p-5 text-center text-xs font-semibold leading-6 text-white/45">
                        ابدأ باختيار نوع الإصابة ليظهر هنا أسلوب المعالجة المناسب.
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="my-6 h-px bg-white/10" />
                <div className="grid gap-3">
                  <SummaryRow icon={Building2} label="المكان" value={property ? getProperty(property)?.label : "لم يُحدد"} />
                  <SummaryRow icon={Maximize2} label="المساحة" value={size ? getSize(size)?.label : "لم تُحدد"} />
                  <SummaryRow icon={MapPin} label="المنطقة" value={area ? getArea(area)?.label : "لم تُحدد"} />
                  <SummaryRow icon={CalendarCheck} label="التوقيت" value={timingLabel} />
                </div>

                <div className="mt-6 rounded-[22px] border border-emerald-300/15 bg-emerald-300/[.07] p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-bold text-emerald-200">النطاق الاسترشادي</span>
                    <span className="rounded-full bg-white/10 px-2 py-1 text-[9px] font-bold text-white/60">غير ملزم</span>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div key={estimate ? `${estimate.min}-${estimate.max}` : "pending"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3">
                      {estimate ? (
                        <div dir="rtl" className="text-2xl font-black tracking-tight text-white sm:text-[28px]">
                          {formatPrice(estimate.min)} – {formatPrice(estimate.max)}
                          <span className="mr-2 text-xs font-bold text-emerald-300">{site.currency}</span>
                        </div>
                      ) : (
                        <div className="text-sm font-extrabold leading-6 text-white/50">أكمل نوع المكان والمساحة لحساب النطاق</div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                  {pests.length > 1 && <p className="mt-3 text-[10px] font-semibold leading-5 text-white/45">نعتمد الإصابة الأعلى تكلفة كأساس، ونضيف 45% من نطاق كل إصابة إضافية بدلاً من جمع الزيارات كاملة.</p>}
                  <p className="mt-3 text-[9px] font-medium leading-5 text-white/35">طريقة الحساب: تعرفة الخدمة × معامل نوع المكان × معامل المساحة، ثم تقريب الناتج لأقرب 50 جنيهاً.</p>
                </div>

                <div className="mt-5 flex items-start gap-2.5 text-[10px] font-semibold leading-5 text-white/50">
                  <Info className="mt-0.5 size-3.5 shrink-0 text-emerald-300" />
                  السعر النهائي يُؤكَّد فوراً عبر واتساب مع خصم خاص لعملاء الموقع، وقد يتغير بعد مراجعة درجة الإصابة.
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => goToStep(5)} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-400 px-3 text-[11px] font-black text-[#0B3B2E] transition-colors hover:bg-emerald-300">
                    <MessageCircle className="size-4" />
                    إكمال الطلب
                  </button>
                  <a href={`tel:${site.phone}`} className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-3 text-[11px] font-black text-white transition-colors hover:bg-white/10">
                    <Phone className="size-3.5" />
                    اتصال مباشر
                  </a>
                </div>
                <button type="button" onClick={copyRequest} className="mt-3 inline-flex w-full items-center justify-center gap-2 py-2 text-[10px] font-bold text-white/45 transition-colors hover:text-white">
                  {copied ? <CheckCircle2 className="size-3.5 text-emerald-300" /> : <Copy className="size-3.5" />}
                  {copied ? "تم نسخ تفاصيل الطلب" : "نسخ تفاصيل الطلب الحالية"}
                </button>
              </div>
              <div className="flex items-center gap-2 border-t border-white/10 bg-black/10 px-6 py-4 text-[10px] font-bold text-white/55 sm:px-7">
                <ShieldCheck className="size-4 text-emerald-300" />
                بياناتك تبقى على جهازك حتى ترسلها بنفسك على واتساب
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {notice && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 25, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.97 }}
            className="fixed bottom-24 left-1/2 z-[70] flex w-[calc(100%-32px)] max-w-md -translate-x-1/2 items-start gap-3 rounded-2xl border border-emerald-200 bg-white p-4 text-xs font-bold leading-6 text-[#0B3B2E] shadow-2xl md:bottom-7"
          >
            <CheckCircle2 className="mt-1 size-5 shrink-0 text-emerald-600" />
            {notice}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function StepTitle({ number, title, note }: { number: string; title: string; note: string }) {
  return (
    <legend className="w-full">
      <span className="mb-2 block text-[10px] font-black tracking-[.15em] text-emerald-600">الخطوة {number}</span>
      <span className="block text-xl font-black tracking-tight text-[#0B3B2E] sm:text-2xl">{title}</span>
      <span className="mt-2 block max-w-xl text-[11px] font-medium leading-6 text-slate-500 sm:text-xs">{note}</span>
    </legend>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p role="alert" className="mt-3 text-[11px] font-bold leading-5 text-red-600">{message}</p>;
}

function SummaryRow({ icon: Icon, label, value }: { icon: typeof Bug; label: string; value?: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/5 text-emerald-300"><Icon className="size-3.5" /></span>
      <span className="text-[10px] font-semibold text-white/40">{label}</span>
      <span className="mr-auto max-w-[58%] truncate text-left text-[11px] font-extrabold text-white/80" title={value}>{value}</span>
    </div>
  );
}
