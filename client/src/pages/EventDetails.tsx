import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import type { Event } from "@shared/schema";
import { useLanguage } from "@/context/LanguageContext";
import { longDate } from "@/lib/site-data";

export default function EventDetails() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const eventId = Number.parseInt(id ?? "", 10);

  const { data: event, isLoading, error } = useQuery<Event>({
    queryKey: [`/api/events/${eventId}`],
    enabled: !Number.isNaN(eventId),
  });

  return (
    <div className="plain-page">
      <Link href="/calendar" className="back-link">{t("site.events.back")}</Link>

      {isLoading && (
        <>
          <div className="sk" style={{ height: 56, width: "60%", marginBottom: 20 }} />
          <div className="sk" style={{ height: 400, marginBottom: 20 }} />
        </>
      )}

      {(error || (!isLoading && !event)) && (
        <p className="empty-note">{t("calendar.noEventsForDate")}</p>
      )}

      {event && (
        <>
          <Helmet><title>{event.title} — Notre-Dame de la Tronchaye</title></Helmet>
          <div className="eyebrow leading" style={{ marginBottom: 16 }}>{longDate(event.date, language)} · {event.time}</div>
          <h1>{event.title}</h1>
          {event.imageUrl && (
            <figure style={{ margin: "32px 0", aspectRatio: "3/2", overflow: "hidden", background: "var(--paper2)" }}>
              <img src={event.imageUrl} alt={event.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </figure>
          )}
          <p className="lede" style={{ whiteSpace: "pre-line", maxWidth: 720 }}>{event.description}</p>
          <div className="contact-cta" style={{ marginTop: 40, padding: "56px 32px" }}>
            <h2 style={{ fontSize: "clamp(28px, 3.6vw, 44px)" }}>{t("site.events.interested")}</h2>
            <div className="row">
              <Link href="/contact" className="btn on-dark">{t("site.events.contact")}</Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
