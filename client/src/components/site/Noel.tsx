import { useEffect } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/context/LanguageContext";
import { multiline } from "@/components/site/Blocks";
import { getNoel, NOEL_ANCHOR, NOEL_TEXT, tx } from "@/lib/noel";

const NOEL_HREF = `/horaires#${NOEL_ANCHOR}`;

/** Bandeau fin au-dessus du menu, sur toutes les pages, jusqu'au 26 décembre. */
export function NoelBanner() {
  const { language: l } = useLanguage();
  if (!getNoel().active) return null;
  return (
    <Link href={NOEL_HREF} className="noel-banner" onClick={() => setTimeout(scrollToNoel, 60)}>
      <span className="star" aria-hidden="true">✦</span>
      <span className="long">{tx(NOEL_TEXT.banner, l)}</span>
      <span className="short">{tx(NOEL_TEXT.bannerShort, l)}</span>
      <span className="cta">{tx(NOEL_TEXT.bannerCta, l)} →</span>
    </Link>
  );
}

/** Encart dans l'image d'accueil : les temps forts encore à venir. */
export function NoelHeroCard() {
  const { language: l } = useLanguage();
  const { active, days } = getNoel();
  if (!active) return null;
  const rows = days
    .map((d) => ({ d, offices: d.offices.filter((o) => o.highlight) }))
    .filter((r) => r.offices.length > 0)
    .slice(0, 3);
  return (
    <Link href={NOEL_HREF} className="noel-card">
      <div className="noel-card-title"><span aria-hidden="true">✦</span> {tx(NOEL_TEXT.cardTitle, l)}</div>
      {rows.map(({ d, offices }) => (
        <div className="noel-card-row" key={d.dates[0]}>
          <div className="day">{tx(d.short, l)}</div>
          <div className="offices">
            {offices.map((o, i) => (
              <span key={i}><b>{tx(o.time, l)}</b> {tx(o.label, l)}</span>
            ))}
          </div>
        </div>
      ))}
      <div className="noel-card-cta">{tx(NOEL_TEXT.cardCta, l)} →</div>
    </Link>
  );
}

function scrollToNoel() {
  if (window.location.hash !== `#${NOEL_ANCHOR}`) return;
  document.getElementById(NOEL_ANCHOR)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Bloc détaillé jour par jour, en tête de la page Horaires. */
export function NoelSchedule() {
  const { language: l } = useLanguage();
  const { active, days } = getNoel();
  useEffect(() => { setTimeout(scrollToNoel, 120); }, []);
  if (!active) return null;
  return (
    <section className="noel" id={NOEL_ANCHOR} aria-labelledby="noel-title">
      <div className="noel-inner">
        <div className="noel-head">
          <div className="eyebrow leading">{tx(NOEL_TEXT.eyebrow, l)}</div>
          <h2 id="noel-title">{multiline(tx(NOEL_TEXT.sectionTitle, l))}</h2>
        </div>
        <div className="noel-grid" data-count={days.length}>
          {days.map((d) => (
            <div className="noel-day" key={d.dates[0]}>
              {d.title && <div className="t">{tx(d.title, l)}</div>}
              <h3>{tx(d.day, l)}</h3>
              {d.offices.map((o, i) => (
                <div className={`item${o.highlight ? " hl" : ""}`} key={i}>
                  <div className="h">{tx(o.time, l)}</div>
                  <div className="d">
                    {tx(o.label, l)}
                    {o.note && <small>{tx(o.note, l)}</small>}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="noel-note">{tx(NOEL_TEXT.sectionNote, l)}</p>
      </div>
    </section>
  );
}

export function useNoelActive(): boolean {
  return getNoel().active;
}
