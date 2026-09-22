import { useState } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import type { Event } from "@shared/schema";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { useLanguage } from "@/context/LanguageContext";
import { Subhead } from "@/components/site/Blocks";
import { longDate, useEvents } from "@/lib/site-data";

const sameDay = (a: Date, b: Date) =>
  a.getDate() === b.getDate() && a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear();

export default function Calendar() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { data: events, isLoading } = useEvents();

  const eventsOn = (d: Date): Event[] => (events ?? []).filter((e) => sameDay(new Date(e.date), d));
  const hasEvent = (d: Date) => eventsOn(d).length > 0;
  const isSunday = (d: Date) => d.getDay() === 0;
  const isNightAdoration = (d: Date) => d.getDay() === 5 && [1, 3].includes(Math.ceil(d.getDate() / 7));

  const upcoming = [...(events ?? [])]
    .filter((e) => !Number.isNaN(new Date(e.date).getTime()))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .filter((e) => new Date(e.date).getTime() >= Date.now() - 86400000)
    .slice(0, 5);

  return (
    <>
      <Helmet>
        <title>{t("calendar.title")} — Notre-Dame de la Tronchaye</title>
        <meta name="description" content={t("calendar.subtitle")} />
      </Helmet>

      <Subhead eyebrow={t("site.calendar.eyebrow")} title={t("site.calendar.title")} lede={t("site.calendar.lede")} />

      <section className="section">
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2fr)", gap: 40 }} className="cal-grid">
          <div>
            <div className="reg-cat" style={{ marginBottom: 40 }}>
              <h3>{t("calendar.legend.title")}</h3>
              <div className="item"><div className="d"><span className="legend-dot" style={{ background: "var(--marian)" }} />{t("calendar.legend.sundayMass")}</div><div className="h">11h00</div></div>
              <div className="item"><div className="d"><span className="legend-dot" style={{ background: "var(--gold)" }} />{t("calendar.legend.nightAdoration")}</div><div className="h">20h → 23h</div></div>
              <div className="item"><div className="d"><span className="legend-dot" style={{ background: "var(--ink)" }} />{t("events.title")}</div><div className="h" /></div>
            </div>
            <div className="reg-cat">
              <h3>{t("calendar.upcomingEvents")}</h3>
              {isLoading && <div className="sk" style={{ height: 60 }} />}
              {!isLoading && upcoming.length === 0 && <p className="note-cat">{t("site.events.empty")}</p>}
              {upcoming.map((e) => (
                <Link key={e.id} href={`/events/${e.id}`} className="item" style={{ display: "grid" }}>
                  <div className="d">{e.title}<small>{longDate(e.date, language)} · {e.time}</small></div>
                  <div className="h">→</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="card" style={{ background: "#fff", border: "1px solid rgba(28,31,33,.08)", padding: 28 }}>
            <CalendarComponent
              mode="single"
              selected={date}
              onSelect={setDate}
              className="p-0"
              modifiers={{ sunday: isSunday, adoration: isNightAdoration, event: hasEvent }}
              modifiersClassNames={{
                sunday: "text-[color:var(--marian)] font-semibold",
                adoration: "text-[color:var(--gold)] font-semibold",
                event: "ring-1 ring-[color:var(--ink)]",
              }}
            />
            {date && (
              <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid rgba(28,31,33,.12)" }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: 22, marginBottom: 12 }}>{longDate(date.toISOString(), language)}</h4>
                {eventsOn(date).length > 0 ? (
                  eventsOn(date).map((e) => (
                    <Link key={e.id} href={`/events/${e.id}`} className="event-row" style={{ gridTemplateColumns: "1fr auto" }}>
                      <div className="title">{e.title}<small>{e.time} — {e.description.slice(0, 120)}{e.description.length > 120 ? "…" : ""}</small></div>
                      <div className="go">{t("site.events.details")}</div>
                    </Link>
                  ))
                ) : (
                  <p className="empty-note" style={{ padding: 0 }}>{t("calendar.noEventsForDate")}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
      <style>{`@media (max-width: 900px) { .cal-grid { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
