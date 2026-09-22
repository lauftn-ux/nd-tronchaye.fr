import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/use-reveal";
import { em } from "@/lib/em";
import { Subhead } from "@/components/site/Blocks";
import { CONTACT } from "@/lib/site-data";

const ROMAN = ["i.", "ii.", "iii.", "iv.", "v.", "vi."];
const SACRAMENTS = [
  { key: "baptism", info: "site.sacraments.baptismInfo", k: "site.sacraments.infoRequest", link: "/contact?motif=baptism" },
  { key: "confirmation", info: "site.sacraments.confirmationInfo", k: "site.sacraments.infoPrep", link: "/contact?motif=information" },
  { key: "eucharist", info: "site.sacraments.eucharistInfo", k: "site.sacraments.infoSchedule", link: "/horaires" },
  { key: "reconciliation", info: "site.sacraments.reconciliationInfo", k: "site.sacraments.infoSchedule", link: "/horaires" },
  { key: "marriage", info: "site.sacraments.marriageInfo", k: "site.sacraments.infoPrep", link: "/contact?motif=marriage" },
  { key: "anointing", info: "site.sacraments.anointingInfo", k: "site.sacraments.infoContact", link: "/contact?motif=anointing" },
] as const;

// "Le Baptême" → Le <em>Baptême</em>.  Single-word titles are fully emphasised.
function accentTitle(title: string) {
  const parts = title.trim().split(" ");
  if (parts.length === 1) return <><em>{title}</em>.</>;
  const last = parts.pop();
  return <>{parts.join(" ")} <em>{last}</em>.</>;
}

export default function Sacraments() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  useReveal([language]);

  return (
    <>
      <Helmet>
        <title>{t("sacraments.title")} — Notre-Dame de la Tronchaye</title>
        <meta name="description" content={t("sacraments.subtitle")} />
      </Helmet>

      <Subhead eyebrow={t("site.sacraments.eyebrow")} title={t("site.sacraments.title")} lede={t("sacraments.subtitle")} />

      <section className="intro-quote reveal">
        <p>{em(t("site.sacraments.quote"))}</p>
        <cite>{t("site.sacraments.quoteCite")}</cite>
      </section>

      <section className="sacr-list">
        {SACRAMENTS.map((s, i) => (
          <div className="sacr-row reveal" key={s.key}>
            <div className="num">{ROMAN[i]}</div>
            <div className="body">
              <h3>{accentTitle(t(`sacraments.${s.key}.title`))}</h3>
              <p>{t(`sacraments.${s.key}.description`)}</p>
            </div>
            <div className="info">
              <div className="k">{t(s.k)}</div>
              <p>{t(s.info, { phone: CONTACT.phoneDisplay })}</p>
              <Link href={s.link} className="more">{t(`sacraments.${s.key}.action`)}</Link>
            </div>
          </div>
        ))}
      </section>

      <section className="contact-cta">
        <h2 className="reveal">{em(t("site.sacraments.ctaTitle"))}</h2>
        <p className="reveal">{t("site.sacraments.ctaText")}</p>
        <div className="row reveal">
          <Link href="/contact" className="btn on-dark">{t("site.sacraments.ctaForm")}</Link>
          <a href={`tel:${CONTACT.phoneTel}`} className="btn-ghost on-dark">{CONTACT.phoneDisplay} →</a>
        </div>
      </section>
    </>
  );
}
