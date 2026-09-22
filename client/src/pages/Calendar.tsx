import { useState } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { fr, enUS, de } from "date-fns/locale";
import type { Event } from "@shared/schema";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/use-reveal";
import { Subhead } from "@/components/site/Blocks";
import { longDate, pickEvents, regularCelebrations, useEvents } from "@/lib/site-data";

const LOCALES = { fr, en: enUS, de } as const;

const sameDay = (a: Date, b: Date) =>
  a.getDate() === b.getDate() && a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear();

export default function Calendar() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const locale = LOCALES[language as keyof typeof LOCALES] ?? fr;
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [month, setMonth] = useState<Date>(new Date());
  const { data: events, isLoading } = useEvents();
  const { list, upcoming } = pickEvents(events, 8);
  useReveal([events, language]);

  const eventsOn = (d: Date): Event[] => (events ?? []).filter((e) => sameDay(new Date(e.date), d));
  const hasEvent = (d: Date) => eventsOn(d).length > 0;
  const isSunday = (d: Date) => d.getDay() === 0;
  const isNightAdoration = (d: Date) => d.getDay() === 5 && [1, 3].includes(Math.ceil(d.getDate() / 7));

  function jumpTo(e: Event) {
    const d = new Date(e.date);
    if (Number.isNaN(d.getTime())) return;
    setMonth(d);
    setDate(d);
  }

  return (
    <>
      <Helmet>
        <title>{t("calendar.title")} — Notre-Dame de la Tronchaye</title>
        <meta name="description" content={t("calendar.subtitle")} />
      </Helmet>

      <Subhead eyebrow={t("site.calendar.eyebrow")} title={t("site.calendar.title")} lede={t("site.calendar.lede")} />

      <section className="section cal-page">
        <div className="cal-grid">
          <div>
            <div className="reg-cat reveal" style={{ marginBottom: 40 }}>
              <h3>{t("calendar.legend.title")}</h3>
              <div className="item"><div className="d"><span className="legend-dot" style={{ background: "var(--marian)" }} />{t("calendar.legend.sundayMass")}</div><div className="h">11h00</div></div>
              <div className="item"><div className="d"><span className="legend-dot" style={{ background: "var(--gold)" }} />{t("calendar.legend.nightAdoration")}</div><div className="h">20h → 23h</div></div>
              <div className="item"><div className="d"><span className="legend-dot legend-ring" />{t("events.title")}</div><div className="h" /></div>
            </div>

            <div className="reg-cat reveal">
              <h3>{upcoming ? t("calendar.upcomingEvents") : t("events.title")}</h3>
              {isLoading && <div className="sk" style={{ height: 60 }} />}
              {!isLoading && list.length === 0 && <p className="note-cat">{t("site.events.empty")}</p>}
              {list.map((e) => (
                <button type="button" key={e.id} className="item cal-event" onClick={() => jumpTo(e)} aria-label={`${e.title} — ${longDate(e.date, language)}`}>
                  <div className="d">{e.title}<small>{longDate(e.date, language)} · {e.time}</small></div>
                  <div className="h">→</div>
                </button>
              ))}
              {!upcoming && list.length > 0 && <p className="note-cat">{t("site.calendar.pastNote")}</p>}
            </div>
          </div>

          <div className="cal-card reveal">
            <CalendarComponent
              mode="single"
              selected={date}
              onSelect={setDate}
              month={month}
              onMonthChange={setMonth}
              locale={locale}
              weekStartsOn={1}
              className="p-0"
              classNames={{ day_selected: "day-selected", day_today: "day-today" }}
              modifiers={{ sunday: isSunday, adoration: isNightAdoration, event: hasEvent }}
              modifiersClassNames={{ sunday: "day-sunday", adoration: "day-adoration", event: "day-event" }}
            />
            {date && (
              <div className="cal-detail">
                <h4>{longDate(date.toISOString(), language)}</h4>

                <div className="cal-regular">
                  <div className="k">{t("site.calendar.regularTitle")}</div>
                  {regularCelebrations(date).length === 0 ? (
                    <p className="empty-note" style={{ padding: "6px 0 0" }}>{t("site.calendar.noRegular")}</p>
                  ) : (
                    regularCelebrations(date).map((c, i) => (
                      <div className="item" key={i}>
                        <div className="d">
                          {t(`site.schedule.${c.type}`)}
                          {c.note && <small>{t(`site.schedule.${c.note}`)}</small>}
                        </div>
                        <div className="h">{c.time}</div>
                      </div>
                    ))
                  )}
                </div>

                <div className="cal-regular" style={{ marginTop: 20 }}>
                  <div className="k">{t("events.title")}</div>
                  {eventsOn(date).length > 0 ? (
                    eventsOn(date).map((e) => (
                      <Link key={e.id} href={`/events/${e.id}`} className="event-row" style={{ gridTemplateColumns: "1fr auto" }}>
                        <div className="title">{e.title}<small>{e.time} — {e.description.slice(0, 140)}{e.description.length > 140 ? "…" : ""}</small></div>
                        <div className="go">{t("site.events.details")}</div>
                      </Link>
                    ))
                  ) : (
                    <p className="empty-note" style={{ padding: "6px 0 0" }}>{t("calendar.noEventsForDate")}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
