/**
 * Horaires de Noël 2026.
 *
 * Tout est ici : modifier ce fichier suffit pour changer les horaires.
 * Affichage automatique jusqu'au samedi 26 décembre 2026 à 23h59 (heure de Paris),
 * puis disparition sans nouvelle mise en ligne. Chaque jour passé est retiré.
 * Pour une autre fête (Pâques...), copier ce fichier et changer dates et textes.
 */

type Txt = { fr: string; en: string; de: string };

export interface NoelOffice {
  time: Txt | string;
  label: Txt;
  /** Précision affichée sous le libellé (lieu, changement d'horaire...) */
  note?: Txt;
  /** Repris dans l'encart de la page d'accueil */
  highlight?: boolean;
}

export interface NoelDay {
  /** Dates couvertes (AAAA-MM-JJ, heure de Paris). Le bloc disparaît après la dernière. */
  dates: string[];
  day: Txt;
  /** Version courte pour l'encart d'accueil */
  short: Txt;
  title?: Txt;
  offices: NoelOffice[];
}

/** Fin d'affichage : samedi 26 décembre 2026, 23h59 heure de Paris. */
export const NOEL_END = new Date("2026-12-26T23:59:59+01:00");
export const NOEL_ANCHOR = "noel";

const MASS: Txt = { fr: "Messe", en: "Mass", de: "Messe" };

export const NOEL_DAYS: NoelDay[] = [
  {
    dates: ["2026-12-22", "2026-12-23"],
    day: { fr: "Mardi 22 et mercredi 23 décembre", en: "Tuesday 22 and Wednesday 23 December", de: "Dienstag 22. und Mittwoch 23. Dezember" },
    short: { fr: "Mar 22 · Mer 23", en: "Tue 22 · Wed 23", de: "Di 22. · Mi 23." },
    title: { fr: "Se préparer à Noël", en: "Preparing for Christmas", de: "Vorbereitung auf Weihnachten" },
    offices: [
      { time: "9h00", label: MASS },
      { time: "10h → 12h", label: { fr: "Confessions", en: "Confessions", de: "Beichte" }, highlight: true },
    ],
  },
  {
    dates: ["2026-12-24"],
    day: { fr: "Jeudi 24 décembre", en: "Thursday 24 December", de: "Donnerstag 24. Dezember" },
    short: { fr: "Jeu 24", en: "Thu 24", de: "Do 24." },
    title: { fr: "Nuit de Noël", en: "Christmas Night", de: "Heilige Nacht" },
    offices: [
      { time: "18h00", label: MASS },
      { time: "23h30", label: { fr: "Veillée de Noël", en: "Christmas vigil", de: "Weihnachtsvigil" }, highlight: true },
      { time: { fr: "Minuit", en: "Midnight", de: "Mitternacht" }, label: { fr: "Messe de la Nuit", en: "Midnight Mass", de: "Christmette" }, highlight: true },
    ],
  },
  {
    dates: ["2026-12-25"],
    day: { fr: "Vendredi 25 décembre", en: "Friday 25 December", de: "Freitag 25. Dezember" },
    short: { fr: "Ven 25", en: "Fri 25", de: "Fr 25." },
    title: { fr: "Jour de Noël", en: "Christmas Day", de: "Weihnachtstag" },
    offices: [
      { time: "8h00", label: { fr: "Messe de l'Aurore", en: "Dawn Mass", de: "Hirtenamt" }, highlight: true },
      { time: "11h00", label: { fr: "Messe du jour", en: "Mass of the Day", de: "Festhochamt" }, highlight: true },
      {
        time: "16h00",
        label: { fr: "Messe à l'EHPAD", en: "Mass at the care home", de: "Messe im Seniorenheim" },
        note: { fr: "Résidence du Pays de Rochefort-en-Terre · ouverte à tous", en: "Résidence du Pays de Rochefort-en-Terre · open to all", de: "Résidence du Pays de Rochefort-en-Terre · für alle offen" },
      },
    ],
  },
  {
    dates: ["2026-12-26"],
    day: { fr: "Samedi 26 décembre", en: "Saturday 26 December", de: "Samstag 26. Dezember" },
    short: { fr: "Sam 26", en: "Sat 26", de: "Sa 26." },
    title: { fr: "Saint Étienne", en: "Saint Stephen", de: "Hl. Stephanus" },
    offices: [
      { time: "10h00", label: MASS, note: { fr: "Au lieu de 9h00", en: "Instead of 9:00", de: "Statt 9.00 Uhr" }, highlight: true },
    ],
  },
];

export const NOEL_TEXT = {
  banner: { fr: "Noël au sanctuaire : messes et confessions", en: "Christmas at the sanctuary: Masses and confessions", de: "Weihnachten im Heiligtum: Messen und Beichte" },
  bannerShort: { fr: "Horaires de Noël", en: "Christmas Mass times", de: "Weihnachtsgottesdienste" },
  bannerCta: { fr: "Voir les horaires", en: "See times", de: "Zeiten ansehen" },
  eyebrow: { fr: "Noël 2026", en: "Christmas 2026", de: "Weihnachten 2026" },
  cardTitle: { fr: "Noël au sanctuaire", en: "Christmas at the sanctuary", de: "Weihnachten im Heiligtum" },
  cardCta: { fr: "Tous les horaires de Noël", en: "All Christmas times", de: "Alle Weihnachtszeiten" },
  sectionTitle: { fr: "Les horaires de la *semaine de Noël*.", en: "Mass times for *Christmas week*.", de: "Gottesdienste in der *Weihnachtswoche*." },
  sectionNote: {
    fr: "Ces horaires remplacent les horaires habituels du 22 au 26 décembre. Dimanche 27 décembre : messe à 11h00, comme chaque dimanche.",
    en: "These times replace the usual schedule from 22 to 26 December. Sunday 27 December: Mass at 11:00, as every Sunday.",
    de: "Diese Zeiten ersetzen vom 22. bis 26. Dezember die üblichen. Sonntag, 27. Dezember: Messe um 11.00 Uhr wie jeden Sonntag.",
  },
};

export type NoelLang = keyof Txt;
export function tx(v: Txt | string, lang: string): string {
  if (typeof v === "string") return v;
  return v[(lang as NoelLang) in v ? (lang as NoelLang) : "fr"];
}

/** Date du jour à Paris au format AAAA-MM-JJ */
function parisDay(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** Période de Noël en cours, et jours encore à venir (le jour même compris). */
export function getNoel(now: Date = new Date()) {
  const active = now.getTime() <= NOEL_END.getTime();
  const today = parisDay(now);
  const days = active ? NOEL_DAYS.filter((d) => d.dates[d.dates.length - 1] >= today) : [];
  return { active: active && days.length > 0, days };
}

/** Offices de Noël d'un jour du calendrier (null si jour ordinaire). */
export function noelOfficesFor(d: Date): NoelOffice[] | null {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), day = String(d.getDate()).padStart(2, "0");
  const key = `${y}-${m}-${day}`;
  return NOEL_DAYS.find((n) => n.dates.includes(key))?.offices ?? null;
}
