"use client";

import { useEffect, useState } from "react";

import { useLanguage } from "@/components/LanguageProvider";
import type { Locale } from "@/lib/translations";

type Match = {
  date: string; // YYYY-MM-DD
  round: string;
  rival?: string; // undefined = jornada de descanso
  home?: boolean;
  time?: string;
};

type Competition = {
  id: string;
  name: string;
  teamKey: "teamMale" | "teamFemale";
  matches: Match[];
  finalDate: string;
};

const COMPETITIONS: Competition[] = [
  {
    id: "lnvp-masc",
    name: "LNVP Masculino · Segunda División",
    teamKey: "teamMale",
    matches: [
      { date: "2026-11-21", round: "J3", rival: "CVP Barcelona", home: true, time: "10:00" },
      { date: "2026-12-19", round: "J4", rival: "K1", home: true, time: "10:00" },
      { date: "2027-01-10", round: "J1", rival: "CV Arenys", home: true, time: "10:00" },
      { date: "2027-01-23", round: "J5", rival: "Gavà", home: true, time: "10:00" },
      { date: "2027-01-30", round: "J2", rival: "Block and Roll", home: false, time: "10:00" },
      { date: "2027-02-07", round: "J9", rival: "INEF", home: true, time: "10:00" },
      { date: "2027-02-13", round: "J6", rival: "Garraf", home: false, time: "10:00" },
      { date: "2027-02-28", round: "J7", rival: "Premià de Dalt", home: true, time: "10:00" },
      { date: "2027-03-14", round: "J8", rival: "BSC", home: false, time: "10:00" }
    ],
    finalDate: "2027-04-11"
  },
  {
    id: "lnvp-fem",
    name: "LNVP Femenino · Segunda División",
    teamKey: "teamFemale",
    matches: [
      { date: "2026-11-22", round: "J3", rival: "INEF", home: false, time: "10:00" },
      { date: "2026-12-20", round: "J4", rival: "CV Premià", home: false, time: "10:00" },
      { date: "2027-01-10", round: "J1", rival: "CV Garraf", home: false, time: "10:00" },
      { date: "2027-01-24", round: "J5", rival: "CV Gavà", home: true, time: "10:00" },
      { date: "2027-01-31", round: "J9", rival: "BSC", home: true, time: "10:00" },
      { date: "2027-02-07", round: "J2", rival: "Block and Roll", home: true, time: "10:00" },
      { date: "2027-02-14", round: "J6", rival: "K1", home: true, time: "10:00" },
      { date: "2027-03-07", round: "J7", rival: "CVP Barcelona", home: true, time: "10:00" },
      { date: "2027-03-14", round: "J8", rival: "Girona", home: false, time: "10:00" }
    ],
    finalDate: "2027-04-11"
  },
  {
    id: "lcc-fem",
    name: "Liga Catalana de Clubs",
    teamKey: "teamFemale",
    matches: [
      { date: "2026-11-28", round: "J1", rival: "BSC Groc", home: true, time: "10:00" },
      { date: "2026-12-20", round: "J2", rival: "Block and Roll", home: false, time: "10:00" },
      { date: "2027-01-10", round: "J7", rival: "Cubelles", home: true, time: "10:00" },
      { date: "2027-01-24", round: "J3", rival: "BSC Taronja", home: true, time: "10:00" },
      { date: "2027-02-13", round: "J4", rival: "Garraf", home: false, time: "10:00" },
      { date: "2027-02-28", round: "J5", rival: "Girona", home: true, time: "10:00" },
      { date: "", round: "J6" }
    ],
    finalDate: "2027-04-11"
  }
];

const INTL_LOCALE: Record<Locale, string> = { es: "es-ES", en: "en-GB", ca: "ca-ES" };

function formatDate(iso: string, locale: Locale) {
  if (!iso) return "–";
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], { day: "2-digit", month: "short" })
    .format(new Date(y, m - 1, d))
    .replace(".", "");
}

export function CompetitionSchedule() {
  const { t, locale } = useLanguage();
  const [active, setActive] = useState(COMPETITIONS[0].id);
  // Se calcula en el cliente para no fijar "hoy" en el momento del build estático.
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    setToday(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`);
  }, []);

  const comp = COMPETITIONS.find((c) => c.id === active) ?? COMPETITIONS[0];

  return (
    <div className="max-w-3xl mx-auto mb-12 text-left">
      <h3 className="font-label-bold text-[12px] font-bold tracking-widest uppercase mb-5 text-center text-secondary-fixed">
        {t("openTryouts.competingIn")}
      </h3>

      <div role="tablist" className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {COMPETITIONS.map((c) => {
          const selected = c.id === active;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(c.id)}
              className={`rounded-[5px] px-4 py-3 text-left transition-colors border ${
                selected
                  ? "bg-secondary border-secondary text-white"
                  : "bg-white/5 border-white/15 text-[#fafafa] hover:bg-white/10"
              }`}
            >
              <span className="block font-label-bold font-bold text-[13px] uppercase leading-tight">{c.name}</span>
              <span className="block font-bold text-[12px] uppercase opacity-90 mt-1">{t(`openTryouts.${c.teamKey}`)}</span>
            </button>
          );
        })}
      </div>

      <ol role="tabpanel" className="space-y-2">
        {comp.matches.map((m) => {
          const played = !!today && !!m.date && m.date < today;
          const isRest = !m.rival;
          return (
            <li
              key={`${comp.id}-${m.round}`}
              className={`flex items-center gap-2 sm:gap-3 rounded-[5px] px-3 sm:px-4 py-3 ${
                played || isRest ? "bg-white/5 border border-dashed border-white/20 opacity-60" : "bg-white text-primary"
              }`}
            >
              <span className="w-[52px] sm:w-16 shrink-0 font-label-bold text-[13px] sm:text-[15px] uppercase">{formatDate(m.date, locale)}</span>
              <span
                className={`shrink-0 text-[11px] font-label-bold rounded-[3px] px-2 py-0.5 ${
                  played || isRest ? "bg-white/10" : "bg-secondary-fixed/40 text-primary"
                }`}
              >
                {m.round}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-label-bold font-extrabold text-[13px] sm:text-[14px] uppercase leading-tight break-words">
                  {isRest ? t("openTryouts.rest") : `vs ${m.rival}`}
                </span>
                {!isRest && (
                  <span
                    className={`sm:hidden block mt-1 text-[10px] font-label-bold uppercase ${
                      played ? "" : m.home ? "text-primary/70" : "text-secondary"
                    }`}
                  >
                    {m.home ? t("openTryouts.home") : t("openTryouts.away")}
                  </span>
                )}
              </span>
              {!isRest && (
                <span
                  className={`hidden sm:inline-block shrink-0 text-[10px] font-label-bold uppercase rounded-full px-3 py-1 border ${
                    m.home
                      ? played
                        ? "border-white/30"
                        : "bg-primary text-white border-primary"
                      : played
                        ? "border-white/30"
                        : "border-secondary text-secondary"
                  }`}
                >
                  {m.home ? t("openTryouts.home") : t("openTryouts.away")}
                </span>
              )}
              <span className="w-12 sm:w-16 shrink-0 text-right font-label-bold text-[13px] sm:text-[14px]">
                {isRest ? (
                  <span className="text-[11px] uppercase">{t("openTryouts.noMatch")}</span>
                ) : played ? (
                  <span className="text-[11px] uppercase">{t("openTryouts.played")}</span>
                ) : (
                  m.time
                )}
              </span>
            </li>
          );
        })}
        <li className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-[5px] px-3 sm:px-4 py-4 bg-secondary text-white">
          <span className="w-[52px] sm:w-16 shrink-0 font-label-bold text-[13px] sm:text-[15px] uppercase">{formatDate(comp.finalDate, locale)}</span>
          <span className="flex-1 font-headline-md text-[20px] uppercase tracking-[0.3em]">{t("openTryouts.final")}</span>
          <span className="text-[12px] uppercase opacity-90">{t("openTryouts.finalTbc")}</span>
        </li>
      </ol>
    </div>
  );
}
