import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/use-reveal";
import { em } from "@/lib/em";
import { Subhead, SectionHead } from "@/components/site/Blocks";
import { NoelSchedule } from "@/components/site/Noel";
import { ADORATION, CONFESSIONS, CONTACT, SUNDAY_MASS, WEEKDAY_MASSES, splitFreeDate, useSpecialEvents, type ScheduleRow } from "@/lib/site-data";

function Category({ title, rows, note }: { title: string; rows: ScheduleRow[]; note: string }) {
  const { t } = useTranslation();
  return (
    <div className="reg-cat reveal">
      <h3>{title}</h3>
      {rows.map((r, i) => (
        <div className="item" key={i}>
          <div className="d">
            {t(`site.schedule.${r.day}`)}
            <small>{t(`site.schedule.${r.type}`)}{r.note ? ` · ${t(`site.schedule.${r.note}`)}` : ""}</small>
          </div>
          {r.time && <div className="h">{r.time}</div>}
        </div>
      ))}
      <p className="note-cat">{note}</p>
    </div>
  );
}

export default function Schedule() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { data: specials, isLoading } = useSpecialEvents();
  useReveal([specials, language]);

  return (
    <>
      <Helmet>
        <title>{t("site.nav.schedule")} — Notre-Dame de la Tronchaye</title>
        <meta name="description" content={t("schedule.subtitle")} />
      </Helmet>

      <Subhead eyebrow={t("site.schedule.page.eyebrow")} title={t("site.schedule.page.title")} lede={t("site.schedule.page.lede")} />

      <NoelSchedule />

      <section className="reg">
        <div className="reg-head reveal">
          <div>
            <div className="eyebrow leading">{t("site.schedule.page.weekEyebrow")}</div>
            <h2>{em(t("site.schedule.page.weekTitle"))}</h2>
          </div>
          <p className="note">{t("site.schedule.page.weekNote")}</p>
        </div>
        <div className="reg-grid">
          <Category title={t("site.schedule.page.catSunday")} rows={[SUNDAY_MASS]} note={t("site.schedule.page.noteSunday")} />
          <Category title={t("site.schedule.page.catWeek")} rows={WEEKDAY_MASSES} note={t("site.schedule.page.noteWeek")} />
          <Category title={t("site.schedule.page.catAdoration")} rows={ADORATION} note={t("site.schedule.page.noteAdoration")} />
          <Category title={t("site.schedule.page.catConfession")} rows={CONFESSIONS} note={t("site.schedule.page.noteConfession")} />
        </div>
      </section>

      <section className="specials">
        <div className="inner">
          <SectionHead eyebrow={t("site.schedule.page.specialsEyebrow")} title={t("site.schedule.page.specialsTitle")} />
          <div className="sp-table">
            {isLoading && [0, 1, 2].map((i) => <div key={i} className="sp-row"><div className="sk" style={{ height: 44, width: 60 }} /><div className="sk" style={{ height: 24, width: "70%" }} /><div /></div>)}
            {!isLoading && (!specials || specials.length === 0) && <p className="empty-note">{t("site.schedule.page.specialsEmpty")}</p>}
            {specials?.map((s) => {
              const d = splitFreeDate(s.date);
              return (
                <div className="sp-row reveal" key={s.id}>
                  <div className="m">{d.num && <b>{d.num}</b>}{d.rest}</div>
                  <div className="title">{s.title}</div>
                  <div className="hours">{s.time}</div>
                </div>
              );
            })}
          </div>
          <div className="reveal" style={{ textAlign: "center", marginTop: 48 }}>
            <Link href="/calendar" className="btn-ghost">{t("site.schedule.page.calendarCta")}</Link>
          </div>
        </div>
      </section>

      <section className="notes-band">
        <div className="card reveal">
          <h4>{em(t("site.schedule.page.openingTitle"))}</h4>
          <p dangerouslySetInnerHTML={{ __html: t("site.schedule.page.openingText", { week: `<strong>${CONTACT.openingWeek}</strong>`, sunday: `<strong>${CONTACT.openingSunday}</strong>`, interpolation: { escapeValue: false } }) }} />
        </div>
        <div className="card reveal">
          <h4>{em(t("site.schedule.page.changesTitle"))}</h4>
          <p dangerouslySetInnerHTML={{ __html: t("site.schedule.page.changesText", { phone: `<strong>${CONTACT.phoneDisplay}</strong>`, interpolation: { escapeValue: false } }) }} />
        </div>
      </section>
    </>
  );
}
