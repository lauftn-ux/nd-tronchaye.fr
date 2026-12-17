import { useQuery } from "@tanstack/react-query";
import type { Event, Photo, SpecialEvent } from "@shared/schema";
import { noelOfficesFor, tx } from "@/lib/noel";

// Recteur du sanctuaire.
export const RECTOR = "Abbé Amaury Brillet";

export const CONTACT = {
  addressLine1: "Place Notre-Dame",
  addressLine2: "56220 Rochefort-en-Terre",
  country: "France",
  phoneDisplay: "02 97 43 33 37",
  phoneTel: "+33297433337",
  email: "sanctuaire@nd-tronchaye.fr",
  openingWeek: "9h → 18h",
  openingSunday: "8h → 19h",
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=-2.3446%2C47.6975%2C-2.3346%2C47.7020&layer=mapnik&marker=47.69975%2C-2.3396",
  mapLink: "https://www.openstreetmap.org/?mlat=47.69975&mlon=-2.3396#map=17/47.69975/-2.3396",
};

// Horaires réguliers (identiques à ceux affichés jusqu'ici sur le site).
// `day`/`type` sont des clés i18n sous site.schedule.*
export type ScheduleRow = { day: string; type: string; time: string; note?: string };

export const SUNDAY_MASS: ScheduleRow = { day: "days.sunday", type: "types.sundayMass", time: "11h00" };
export const WEEKDAY_MASSES: ScheduleRow[] = [
  { day: "days.tuesday", type: "types.weekdayMass", time: "9h00" },
  { day: "days.wednesday", type: "types.weekdayMass", time: "9h00" },
  { day: "days.thursday", type: "types.eveningMass", time: "18h00" },
  { day: "days.friday", type: "types.weekdayMass", time: "9h00" },
  { day: "days.saturday", type: "types.weekdayMass", time: "9h00" },
];
export const ADORATION: ScheduleRow[] = [
  { day: "days.thursday", type: "types.adoration", time: "18h45", note: "notes.afterEveningMass" },
  { day: "days.firstThirdFriday", type: "types.nightAdoration", time: "20h → 23h" },
  { day: "days.saturday", type: "types.rosary", time: "~9h45", note: "notes.afterMass" },
];
export const CONFESSIONS: ScheduleRow[] = [
  { day: "days.afterEachMass", type: "types.confession", time: "" },
  { day: "days.byAppointment", type: "types.confession", time: CONTACT.phoneDisplay },
];

// Condensé affiché sur la page d'accueil.
export const HOME_SCHEDULE: ScheduleRow[] = [
  SUNDAY_MASS,
  { day: "days.tueWedFriSat", type: "types.weekdayMass", time: "9h00" },
  { day: "days.thursday", type: "types.eveningMass", time: "18h00" },
  { day: "days.firstThirdFriday", type: "types.nightAdoration", time: "20h → 23h" },
  { day: "days.saturday", type: "types.rosary", time: "~9h45" },
];

// Regular celebrations for a given calendar day (i18n keys under site.schedule.*).
// `text` = libellé déjà traduit (jours de fête, voir lib/noel.ts), sinon `type` est une clé i18n.
export function regularCelebrations(d: Date, lang = "fr"): { type: string; time: string; note?: string; text?: string; noteText?: string }[] {
  const noel = noelOfficesFor(d);
  if (noel) return noel.map((o) => ({ type: "", time: tx(o.time, lang), text: tx(o.label, lang), noteText: o.note ? tx(o.note, lang) : undefined }));
  const dow = d.getDay(); // 0 = Sunday
  const nth = Math.ceil(d.getDate() / 7);
  const out: { type: string; time: string; note?: string }[] = [];
  if (dow === 0) out.push({ type: "types.sundayMass", time: "11h00" });
  if ([2, 3, 5, 6].includes(dow)) out.push({ type: "types.weekdayMass", time: "9h00" });
  if (dow === 4) {
    out.push({ type: "types.eveningMass", time: "18h00" });
    out.push({ type: "types.adoration", time: "18h45", note: "notes.afterEveningMass" });
  }
  if (dow === 6) out.push({ type: "types.rosary", time: "~9h45", note: "notes.afterMass" });
  if (dow === 5 && (nth === 1 || nth === 3)) out.push({ type: "types.nightAdoration", time: "20h → 23h" });
  return out;
}

export function useEvents() {
  return useQuery<Event[]>({ queryKey: ["/api/events"] });
}
export function useSpecialEvents() {
  return useQuery<SpecialEvent[]>({ queryKey: ["/api/events/special/all"] });
}
export function usePhotos() {
  return useQuery<Photo[]>({ queryKey: ["/api/photos"] });
}

export function startOfToday(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

const atMidnight = (d: Date) => { const c = new Date(d); c.setHours(0, 0, 0, 0); return c; };

export function eventStart(e: Event): Date {
  return new Date(e.date);
}

// Falls back to the start date when no (valid) end date is set.
export function eventEnd(e: Event): Date {
  const end = e.endDate ? new Date(e.endDate) : NaN;
  const d = end instanceof Date && !Number.isNaN(end.getTime()) ? end : eventStart(e);
  return d.getTime() < eventStart(e).getTime() ? eventStart(e) : d;
}

export function isMultiDay(e: Event): boolean {
  return atMidnight(eventEnd(e)).getTime() > atMidnight(eventStart(e)).getTime();
}

export function eventCoversDay(e: Event, day: Date): boolean {
  const s = atMidnight(eventStart(e)).getTime();
  if (Number.isNaN(s)) return false;
  const t = atMidnight(day).getTime();
  return t >= s && t <= atMidnight(eventEnd(e)).getTime();
}

// Returns events that are upcoming or still running, sorted by start date;
// if none, the most recent ones descending.
export function pickEvents(events: Event[] | undefined, limit = 4): { list: Event[]; upcoming: boolean } {
  if (!events || events.length === 0) return { list: [], upcoming: true };
  const today = startOfToday().getTime();
  const withDate = events
    .map((e) => ({ e, start: eventStart(e).getTime(), end: atMidnight(eventEnd(e)).getTime() }))
    .filter((x) => !Number.isNaN(x.start));
  const upcoming = withDate.filter((x) => x.end >= today).sort((a, b) => a.start - b.start);
  if (upcoming.length > 0) return { list: upcoming.slice(0, limit).map((x) => x.e), upcoming: true };
  const recent = withDate.sort((a, b) => b.start - a.start).slice(0, limit).map((x) => x.e);
  return { list: recent, upcoming: false };
}

// All events split into upcoming/ongoing (soonest first) and past (most recent first).
export function splitEvents(events: Event[] | undefined): { upcoming: Event[]; past: Event[] } {
  if (!events) return { upcoming: [], past: [] };
  const today = startOfToday().getTime();
  const dated = events.filter((e) => !Number.isNaN(eventStart(e).getTime()));
  const upcoming = dated.filter((e) => atMidnight(eventEnd(e)).getTime() >= today).sort((a, b) => eventStart(a).getTime() - eventStart(b).getTime());
  const past = dated.filter((e) => atMidnight(eventEnd(e)).getTime() < today).sort((a, b) => eventStart(b).getTime() - eventStart(a).getTime());
  return { upcoming, past };
}

// The nearest upcoming (or ongoing) event flagged "featured" in the admin, if any.
export function pickFeatured(events: Event[] | undefined): Event | undefined {
  if (!events) return undefined;
  const today = startOfToday().getTime();
  return events
    .filter((e) => e.featured && !Number.isNaN(eventStart(e).getTime()) && atMidnight(eventEnd(e)).getTime() >= today)
    .sort((a, b) => eventStart(a).getTime() - eventStart(b).getTime())[0];
}

export function excerpt(text: string, max = 260): string {
  const first = text.split(/\n\s*\n/)[0].trim();
  return first.length > max ? first.slice(0, max).replace(/\s+\S*$/, "").trimEnd() + "…" : first;
}

export function splitEventDate(dateStr: string, lang: string): { main: string; sub: string } {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return { main: dateStr, sub: "" };
  const main = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short" }).format(d);
  const sub = new Intl.DateTimeFormat(lang, { weekday: "long" }).format(d);
  return { main, sub };
}

// "6 → 7 oct." / "mardi → mercredi" for multi-day events, otherwise splitEventDate().
export function formatEventRange(e: Event, lang: string): { main: string; sub: string } {
  if (!isMultiDay(e)) return splitEventDate(e.date, lang);
  const s = eventStart(e), en = eventEnd(e);
  const weekday = (d: Date) => new Intl.DateTimeFormat(lang, { weekday: "long" }).format(d);
  const sub = `${weekday(s)} → ${weekday(en)}`;
  if (s.getMonth() === en.getMonth() && s.getFullYear() === en.getFullYear()) {
    const day = (d: Date) => new Intl.DateTimeFormat(lang, { day: "numeric" }).format(d);
    const month = new Intl.DateTimeFormat(lang, { month: "short" }).format(s);
    return { main: `${day(s)} → ${day(en)} ${month}`, sub };
  }
  return { main: `${splitEventDate(e.date, lang).main} → ${splitEventDate(eventEnd(e).toISOString(), lang).main}`, sub };
}

export function longDate(dateStr: string, lang: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat(lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);
}

export function longRange(e: Event, lang: string): string {
  if (!isMultiDay(e)) return longDate(e.date, lang);
  return `${longDate(e.date, lang)} → ${longDate(eventEnd(e).toISOString(), lang)}`;
}

// "15 août 2023" → { num: "15", rest: "août 2023" }; anything else → { num: "", rest: raw }
export function splitFreeDate(raw: string): { num: string; rest: string } {
  const m = raw.trim().match(/^(\d{1,2})(?:er|e|ᵉ)?\s+(.+)$/i);
  if (!m) return { num: "", rest: raw };
  return { num: m[1].padStart(2, "0"), rest: m[2] };
}
