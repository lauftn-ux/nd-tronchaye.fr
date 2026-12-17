import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import type { Event } from "@shared/schema";
import { excerpt, formatEventRange } from "@/lib/site-data";

// Carte d'actualité : image, date, titre, extrait. Utilisée sur l'accueil et la page Actualités.
export function NewsCard({ ev, lang, past = false }: { ev: Event; lang: string; past?: boolean }) {
  const { t } = useTranslation();
  const d = formatEventRange(ev, lang);
  return (
    <Link href={`/events/${ev.id}`} className={`news-card reveal${past ? " is-past" : ""}`}>
      <div className="news-media">
        {ev.imageUrl && <img src={ev.imageUrl} alt="" loading="lazy" />}
        <span className="news-date">{d.main}<small>{d.sub}</small></span>
      </div>
      <div className="news-body">
        {ev.time && <div className="news-time">{ev.time}</div>}
        <h3>{ev.title}</h3>
        <p>{excerpt(ev.description, 150)}</p>
        <span className="more">{t("site.news.read")}</span>
      </div>
    </Link>
  );
}
