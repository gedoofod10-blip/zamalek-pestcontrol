import { MotionConfig } from "framer-motion";
import { useCallback, useState } from "react";
import type { AreaId, PestId } from "./config/site";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Location from "./components/Location";
import Navbar from "./components/Navbar";
import Process from "./components/Process";
import QuoteCalculator, { type QuotePreset } from "./components/QuoteCalculator";
import Services from "./components/Services";
import Trust from "./components/Trust";

export default function App() {
  const [quotePreset, setQuotePreset] = useState<QuotePreset | null>(null);

  const selectService = useCallback((id: PestId) => {
    setQuotePreset({ id, key: Date.now() });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      document.getElementById("quote")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    });
  }, []);

  const selectArea = useCallback((area: AreaId) => {
    setQuotePreset({ area, key: Date.now() });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      document.getElementById("quote")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-white text-slate-900">
        <Navbar />
      <main>
        <Hero />
        <QuoteCalculator preset={quotePreset} />
        <Services onSelect={selectService} />
        <Process />
        <Trust />
        <Location onQuoteArea={selectArea} />
        <Faq />
      </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
