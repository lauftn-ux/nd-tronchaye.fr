import { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import type { Photo } from "@shared/schema";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/use-reveal";
import { em } from "@/lib/em";
import { Subhead } from "@/components/site/Blocks";
import Lightbox from "@/components/site/Lightbox";
import { usePhotos } from "@/lib/site-data";

// Layout rhythm: an accent cell (span 6) opens the grid and another one sits mid-grid;
// a quote block is inserted after the 5th photo.
function cellClass(i: number, total: number) {
  if (i === 0) return "portrait-wide";
  if (total >= 9 && i === 8) return "portrait-wide";
  return "portrait";
}

export default function Gallery() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { data: photos, isLoading } = usePhotos();
  const [selected, setSelected] = useState<Photo | null>(null);
  useReveal([photos, language]);

  return (
    <>
      <Helmet>
        <title>{t("gallery.pageHeading")} — Notre-Dame de la Tronchaye</title>
        <meta name="description" content={t("gallery.pageDescription")} />
      </Helmet>

      <Subhead eyebrow={t("site.gallery.eyebrow")} title={t("site.gallery.title")} lede={t("site.gallery.lede")} />

      <section className="gal">
        <div className="gal-grid">
          {isLoading && Array.from({ length: 6 }).map((_, i) => <div key={i} className="gal-sk sk" />)}
          {!isLoading && (!photos || photos.length === 0) && <p className="empty-note" style={{ gridColumn: "1 / -1" }}>{t("site.gallery.empty")}</p>}
          {photos?.map((p, i) => (
            <Fragment key={p.id}>
              <button
                type="button"
                className={`cell ${cellClass(i, photos.length)}`}
                onClick={() => setSelected(p)}
                aria-label={p.title}
              >
                <img src={p.url} alt={p.title} loading={i < 4 ? "eager" : "lazy"} />
                <div className="cap">{p.title}</div>
              </button>
              {i === 4 && (
                <div className="gal-quote">
                  <blockquote>{em(t("site.gallery.quote"))}</blockquote>
                  <cite>{t("site.gallery.quoteCite")}</cite>
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </section>

      {selected && <Lightbox src={selected.url} title={selected.title} onClose={() => setSelected(null)} />}
    </>
  );
}
