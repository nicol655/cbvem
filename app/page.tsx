"use client";

import Link from "next/link";

import { HomeHeroCollage } from "@/components/HomeHeroCollage";
import { useLanguage } from "@/components/LanguageProvider";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { WHATSAPP_DEFAULT } from "@/lib/site";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <SiteNav />
      <main>
        <HomeHeroCollage />

        {/* Hook */}
        <section className="bg-surface-container-low py-section-mobile md:py-section-desktop relative overflow-hidden">
          <div className="max-w-container-max mx-auto px-gutter text-center">
            <ScrollReveal className="max-w-3xl mx-auto">
              <span className="material-symbols-outlined fill text-secondary text-5xl mb-6">beach_access</span>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary uppercase mb-6">
                {t("home.hookTitle")}
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                {t("home.hookText")}
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Teaser Bento */}
        <section className="py-section-mobile md:py-section-desktop">
          <div className="max-w-container-max mx-auto px-gutter">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ScrollReveal className="group relative bg-white p-10 rounded-[5px] ambient-shadow overflow-hidden transition-all hover:scale-[1.02]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-5 rounded-[5px] -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
                <span className="material-symbols-outlined text-secondary text-4xl mb-6">fitness_center</span>
                <h3 className="font-headline-md text-headline-md text-primary uppercase mb-4">
                  {t("home.bento.trainingTitle")}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  {t("home.bento.trainingText")}
                </p>
                <Link
                  className="inline-block uppercase font-label-bold text-label-bold text-secondary border-b-2 border-secondary/20 group-hover:border-secondary transition-all"
                  href="/entrenamientos"
                >
                  {t("home.bento.trainingCta")}
                </Link>
              </ScrollReveal>

              <ScrollReveal
                delay={0.15}
                className="group relative bg-primary p-10 rounded-[5px] ambient-shadow overflow-hidden transition-all hover:scale-[1.02]"
              >
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-white opacity-5 rounded-[5px] -mr-10 -mb-10 group-hover:scale-110 transition-transform" />
                <span className="material-symbols-outlined text-secondary text-4xl mb-6">trophy</span>
                <h3 className="font-headline-md text-headline-md text-white uppercase mb-4">
                  {t("home.bento.tournamentsTitle")}
                </h3>
                <p className="font-body-md text-body-md text-white/70 mb-8">
                  {t("home.bento.tournamentsText")}
                </p>
                <Link
                  className="inline-block uppercase font-label-bold text-label-bold text-secondary border-b-2 border-secondary/20 group-hover:border-secondary transition-all"
                  href="/torneos"
                >
                  {t("home.bento.tournamentsCta")}
                </Link>
              </ScrollReveal>

              <ScrollReveal
                delay={0.3}
                className="group relative bg-white p-10 rounded-[5px] ambient-shadow overflow-hidden transition-all hover:scale-[1.02]"
              >
                <div className="absolute top-1/2 left-0 w-24 h-24 bg-primary opacity-5 rounded-[5px] -ml-12 -translate-y-1/2 group-hover:scale-150 transition-transform" />
                <span className="material-symbols-outlined text-secondary text-4xl mb-6">event_available</span>
                <h3 className="font-headline-md text-headline-md text-primary uppercase mb-4">
                  {t("home.bento.campsTitle")}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                  {t("home.bento.campsText")}
                </p>
                <Link
                  className="inline-block uppercase font-label-bold text-label-bold text-secondary border-b-2 border-secondary/20 group-hover:border-secondary transition-all"
                  href="/eventos-camps"
                >
                  {t("home.bento.campsCta")}
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Liga Nacional */}
        <section className="pb-section-mobile md:pb-section-desktop">
          <div className="max-w-container-max mx-auto px-gutter">
            <ScrollReveal>
              <Link
                href="/torneos#liga"
                className="group relative block overflow-hidden rounded-[5px] bg-primary-container text-white p-8 md:p-14 ambient-shadow transition-all hover:scale-[1.01]"
              >
                <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary opacity-5 pointer-events-none -rotate-12 translate-x-1/4" />
                <div className="absolute -left-24 -bottom-24 w-80 h-80 bg-secondary rounded-full opacity-10 blur-3xl pointer-events-none" />
                <div className="relative z-10 grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
                  <div>
                    <span className="font-label-bold text-label-bold text-secondary-fixed uppercase tracking-[0.2em] mb-4 block">
                      {t("home.league.eyebrow")}
                    </span>
                    <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase mb-6">
                      {t("home.league.title")}
                    </h2>
                    <p className="font-body-lg text-body-lg text-on-primary-container mb-8 max-w-xl">
                      {t("home.league.text")}
                    </p>
                    <span className="btn-shine uppercase bg-secondary text-white font-label-bold text-label-bold px-8 py-4 rounded-[5px] inline-flex items-center gap-2 transition-colors group-hover:bg-white group-hover:text-primary">
                      <span className="material-symbols-outlined">calendar_month</span>
                      {t("home.league.cta")}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {[
                      { name: "LNVP Masculino · 2ª División", team: t("home.league.teamMale") },
                      { name: "LNVP Femenino · 2ª División", team: t("home.league.teamFemale") },
                      { name: "Liga Catalana de Clubs", team: t("home.league.teamFemale") }
                    ].map((c) => (
                      <li
                        key={c.name}
                        className="flex items-center gap-4 rounded-[5px] bg-white/5 border border-white/15 px-5 py-4"
                      >
                        <span className="material-symbols-outlined fill text-secondary-fixed">sports_volleyball</span>
                        <span>
                          <span className="block font-label-bold font-bold text-[14px] uppercase leading-tight">{c.name}</span>
                          <span className="block text-[12px] uppercase text-on-primary-container mt-1">{c.team}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* Free trial CTA */}
        <section className="py-section-mobile md:py-section-desktop relative bg-surface-container-low overflow-hidden" id="solicitud">
          <div className="absolute inset-0 beach-grain pointer-events-none" />
          <div className="max-w-container-max mx-auto px-gutter relative z-10">
            <ScrollReveal className="bg-white rounded-[5px] p-8 md:p-16 shadow-[0_40px_80px_-20px_rgba(43,43,73,0.12)] max-w-2xl mx-auto text-center flex flex-col items-center">
              <span className="font-label-bold text-label-bold text-secondary uppercase tracking-[0.2em] mb-4 block">
                {t("home.lead.eyebrow")}
              </span>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary uppercase mb-6">
                {t("home.lead.titleLine1")} <br />
                <span className="text-secondary">{t("home.lead.titleHighlight")}</span>
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8">{t("home.lead.text")}</p>
              <ul className="space-y-4 text-left mb-10">
                {[t("home.lead.bullet1"), t("home.lead.bullet2"), t("home.lead.bullet3")].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-on-surface font-body-md">
                    <span className="material-symbols-outlined fill text-secondary">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP_DEFAULT}
                target="_blank"
                rel="noreferrer"
                className="btn-shine uppercase bg-secondary text-on-secondary font-label-bold text-label-bold px-10 py-4 rounded-[5px] shadow-lg inline-flex items-center gap-2"
              >
                <span className="material-symbols-outlined">chat</span>
                {t("home.lead.whatsapp")}
              </a>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
