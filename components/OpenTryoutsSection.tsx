"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { CompetitionSchedule } from "@/components/CompetitionSchedule";
import { useLanguage } from "@/components/LanguageProvider";

export function OpenTryoutsSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"]
  });

  // Full 30% -> 100% zoom-in on desktop; a subtler 85% -> 100% on mobile so the
  // text block doesn't shrink to an unreadable size on small screens.
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.85, 1] : [0.3, 1]);

  return (
    <section ref={sectionRef} id="liga" className="bg-surface scroll-mt-24">
      <motion.div style={{ scale }} className="min-h-screen flex items-center bg-primary-container text-[#fafafa] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary opacity-5 pointer-events-none -rotate-12 translate-x-1/4" />
        <div className="absolute -left-24 -bottom-24 w-96 h-96 bg-secondary rounded-full opacity-10 blur-3xl pointer-events-none" />
        <div className="max-w-container-max mx-auto px-gutter py-20 md:py-28 text-center relative z-10 w-full">
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-secondary-fixed mb-3">
            {t("openTryouts.badge")}
          </h2>
          <p className="font-headline-md text-[20px] md:text-headline-md uppercase leading-tight mb-10 max-w-3xl mx-auto">
            {t("openTryouts.subtitle")}
          </p>
          <CompetitionSchedule />
        </div>
      </motion.div>
    </section>
  );
}
