import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/use-reveal";
import { em } from "@/lib/em";
import { Subhead, SectionHead } from "@/components/site/Blocks";

const TIMELINE = ["c12", "c13", "c15", "c16", "y1793", "y1860", "y1925", "y2021"] as const;
const ARCH = ["a1", "a2", "a3", "a4"] as const;
const RESTORATIONS = [
  { key: "r1", label: "history.architecture.restoration1" },
  { key: "r2", label: "history.architecture.restoration2" },
  { key: "r3", label: "history.architecture.restoration3" },
  { key: "r4", label: "history.architecture.restoration4" },
] as const;

export default function History() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  useReveal([language]);

  return (
    <>
      <Helmet>
        <title>{t("history.pageHeading")} — Notre-Dame de la Tronchaye</title>
        <meta name="description" content={t("history.pageDescription")} />
      </Helmet>

      <Subhead eyebrow={t("site.history.eyebrow")} title={t("site.history.title")} lede={t("site.history.lede")} />

      <section className="origin">
        <div className="photo reveal"><img src="/IMG_9310.webp" alt={t("history.architecture.statue")} /></div>
        <div className="txt reveal">
          <div className="eyebrow leading">{t("site.history.originsEyebrow")}</div>
          <h2>{em(t("site.history.originsTitle"))}</h2>
          <p>{t("history.origins.paragraph1")}</p>
          <p>{t("history.origins.paragraph2")}</p>
          <p>{t("history.origins.paragraph3")}</p>
          <blockquote>{t("site.history.originsQuote")}</blockquote>
        </div>
      </section>

      <section className="timeline band-slate">
        <div className="inner">
          <SectionHead eyebrow={t("site.history.timelineEyebrow")} title={t("site.history.timelineTitle")} />
          <div className="tl-grid">
            {TIMELINE.map((k) => (
              <div className="tl-item reveal" key={k}>
                <div className="yr">{em(t(`site.history.tl.${k}.yr`))}</div>
                <h4>{t(`site.history.tl.${k}.h`)}</h4>
                <p>{t(`site.history.tl.${k}.p`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="arch">
        <SectionHead eyebrow={t("site.history.archEyebrow")} title={t("site.history.archTitle")} text={t("history.architecture.paragraph1")} />
        <div className="arch-grid">
          {ARCH.map((k, i) => (
            <div className="arch-block reveal" key={k}>
              <div className="n">{["i.", "ii.", "iii.", "iv."][i]}</div>
              <h3>{em(t(`site.history.arch.${k}.title`))}</h3>
              <p>{t(`site.history.arch.${k}.text`)}</p>
            </div>
          ))}
        </div>
        <div className="arch-photos">
          <figure className="reveal"><img src="/IMG_9315.webp" alt={t("site.history.photo1")} loading="lazy" /></figure>
          <figure className="reveal"><img src="/IMG_9302.webp" alt={t("site.history.photo2")} loading="lazy" /></figure>
        </div>
      </section>

      <section className="rest">
        <div className="inner">
          <SectionHead eyebrow={t("site.history.restEyebrow")} title={t("site.history.restTitle")} />
          <div className="rest-list">
            {RESTORATIONS.map((r) => (
              <div className="rest-row reveal" key={r.key}>
                <div className="years">{em(t(`site.history.rest.${r.key}.years`))}</div>
                <div className="title">{t(r.label)}</div>
                <div className="kind">{t(`site.history.rest.${r.key}.kind`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="eyebrow centered reveal" style={{ marginBottom: 28 }}>{t("site.history.spiritualEyebrow")}</div>
        <blockquote className="reveal">« {t("history.spiritualSignificance.quote")} »</blockquote>
        <p className="reveal" style={{ marginTop: 32, color: "var(--stone-d)", fontSize: 16, lineHeight: 1.75, maxWidth: 640, marginLeft: "auto", marginRight: "auto" }}>
          {t("history.spiritualSignificance.paragraph1")} {t("history.spiritualSignificance.paragraph2")}
        </p>
        <cite className="reveal">{t("site.history.closingCite")}</cite>
      </section>
    </>
  );
}
