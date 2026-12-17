import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/use-reveal";
import { Subhead } from "@/components/site/Blocks";
import { NewsCard } from "@/components/site/NewsCard";
import { formatEventRange, splitEvents, useEvents } from "@/lib/site-data";

export default function News() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { data: events, isLoading } = useEvents();
  const { upcoming, past } = splitEvents(events);
  useReveal([events, language]);

  return (
    <>
      <Helmet>
        <title>{`${t("site.nav.news")} · Notre-Dame de la Tronchaye`}</title>
        <meta name="description" content={t("site.news.pageLede")} />
      </Helmet>

      <Subhead eyebrow={t("site.news.eyebrow")} title={t("site.news.title")} lede={t("site.news.pageLede")} />

      <section className="news news-page">
        <div className="inner">
          <div className="news-subhead reveal">
            <h2>{t("site.news.upcoming")}</h2>
            <Link href="/calendar" className="more">{t("site.news.calendar")}</Link>
          </div>
          <div className="news-grid">
            {isLoading && [0, 1, 2].map((i) => <div key={i} className="sk" style={{ height: 380 }} />)}
            {!isLoading && upcoming.length === 0 && <p className="empty-note">{t("site.news.emptyUpcoming")}</p>}
            {upcoming.map((ev) => <NewsCard key={ev.id} ev={ev} lang={language} />)}
          </div>

          {past.length > 0 && (
            <>
              <div className="news-subhead reveal" style={{ marginTop: 96 }}>
                <h2>{t("site.news.past")}</h2>
              </div>
              <div className="events-list">
                {past.slice(0, 24).map((ev) => {
                  const d = formatEventRange(ev, language);
                  return (
                    <Link key={ev.id} href={`/events/${ev.id}`} className="event-row reveal">
                      <div className="date">{d.main}<small>{d.sub}</small></div>
                      <div className="title">{ev.title}<small>{ev.description.length > 110 ? ev.description.slice(0, 110).trimEnd() + "…" : ev.description}</small></div>
                      <div className="hour">{ev.time}</div>
                      <div className="go">{t("site.events.details")}</div>
                    </Link>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
