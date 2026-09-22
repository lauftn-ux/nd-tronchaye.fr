import { useQuery } from "@tanstack/react-query";
import type { Event, Photo, SpecialEvent } from "@shared/schema";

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
export function regularCelebrations(d: Date): { type: string; time: string; note?: string }[] {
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

// Returns upcoming events sorted ascending; if none, the most recent ones descending.
export function pickEvents(events: Event[] | undefined, limit = 4): { list: Event[]; upcoming: boolean } {
  if (!events || events.length === 0) return { list: [], upcoming: true };
  const today = startOfToday().getTime();
  const withDate = events
    .map((e) => ({ e, t: new Date(e.date).getTime() }))
    .filter((x) => !Number.isNaN(x.t));
  const upcoming = withDate.filter((x) => x.t >= today).sort((a, b) => a.t - b.t);
  if (upcoming.length > 0) return { list: upcoming.slice(0, limit).map((x) => x.e), upcoming: true };
  const recent = withDate.sort((a, b) => b.t - a.t).slice(0, limit).map((x) => x.e);
  return { list: recent, upcoming: false };
}

export function splitEventDate(dateStr: string, lang: string): { main: string; sub: string } {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return { main: dateStr, sub: "" };
  const main = new Intl.DateTimeFormat(lang, { day: "numeric", month: "short" }).format(d);
  const sub = new Intl.DateTimeFormat(lang, { weekday: "long" }).format(d);
  return { main, sub };
}

export function longDate(dateStr: string, lang: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat(lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);
}

// "15 août 2023" → { num: "15", rest: "août 2023" }; anything else → { num: "", rest: raw }
export function splitFreeDate(raw: string): { num: string; rest: string } {
  const m = raw.trim().match(/^(\d{1,2})(?:er|e|ᵉ)?\s+(.+)$/i);
  if (!m) return { num: "", rest: raw };
  return { num: m[1].padStart(2, "0"), rest: m[2] };
}
