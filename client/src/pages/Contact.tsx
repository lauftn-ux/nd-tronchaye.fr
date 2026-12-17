import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/use-reveal";
import { em } from "@/lib/em";
import { multiline, Subhead, SectionHead } from "@/components/site/Blocks";
import { apiRequest } from "@/lib/queryClient";
import { RECTOR, CONTACT } from "@/lib/site-data";

const SUBJECTS = ["information", "baptism", "marriage", "funeral", "confession", "anointing", "intention", "donation", "mass", "visit", "other"] as const;
type Subject = (typeof SUBJECTS)[number];

type Errors = Partial<Record<"firstName" | "lastName" | "email" | "subject" | "message" | "consent", string>>;

export default function Contact() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [location] = useLocation();
  useReveal([language]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState<Subject | "">("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    const motif = new URLSearchParams(window.location.search).get("motif");
    if (motif && (SUBJECTS as readonly string[]).includes(motif)) setSubject(motif as Subject);
  }, [location]);

  function validate(): boolean {
    const e: Errors = {};
    if (firstName.trim().length < 1) e.firstName = t("site.contact.errRequired");
    if (lastName.trim().length < 1) e.lastName = t("site.contact.errRequired");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = t("site.contact.errEmail");
    if (!subject) e.subject = t("site.contact.errRequired");
    if (message.trim().length < 10) e.message = t("site.contact.errMessage");
    if (!consent) e.consent = t("site.contact.errConsent");
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    const body = phone.trim() ? `${message.trim()}\n\n— ${t("site.contact.phoneField")} : ${phone.trim()}` : message.trim();
    try {
      await apiRequest("POST", "/api/contact", {
        name: `${firstName.trim()} ${lastName.trim()}`,
        email: email.trim(),
        subject,
        message: body,
      });
      setStatus("success");
      setFirstName(""); setLastName(""); setEmail(""); setPhone(""); setSubject(""); setMessage(""); setConsent(false);
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <Helmet>
        <title>{t("contact.title")} — Notre-Dame de la Tronchaye</title>
        <meta name="description" content={t("contact.subtitle")} />
      </Helmet>

      <Subhead eyebrow={t("site.contact.eyebrow")} title={t("site.contact.title")} lede={t("site.contact.lede")} />

      <section className="contact-grid">
        <div className="contact-info reveal">
          <div className="eyebrow leading">{t("site.contact.infoEyebrow")}</div>
          <h2>{multiline(t("site.contact.infoTitle"))}</h2>
          <p className="intro">{t("site.contact.infoIntro")}</p>

          <div className="info-block">
            <div className="k">{t("site.contact.rector")}</div>
            <div className="v">{RECTOR}</div>
          </div>
          <div className="info-block">
            <div className="k">{t("site.contact.address")}</div>
            <div className="v">{CONTACT.addressLine1}</div>
            <div className="sub">{CONTACT.addressLine2}, {CONTACT.country}</div>
          </div>
          <div className="info-block">
            <div className="k">{t("site.contact.phone")}</div>
            <div className="v"><a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a></div>
            <div className="sub">{t("site.contact.phoneSub")}</div>
          </div>
          <div className="info-block">
            <div className="k">{t("site.contact.email")}</div>
            <div className="v"><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
            <div className="sub">{t("site.contact.emailSub")}</div>
          </div>
          <div className="info-block">
            <div className="k">{t("site.contact.opening")}</div>
            <div className="v">{t("site.contact.openingV", { week: CONTACT.openingWeek, sunday: CONTACT.openingSunday })}</div>
            <div className="sub">{t("site.contact.openingSub")}</div>
          </div>
        </div>

        <form className="form-card reveal" onSubmit={onSubmit} noValidate>
          <h3>{em(t("site.contact.formTitle"))}</h3>
          <p>{t("site.contact.formIntro")}</p>

          <div className="form-row two">
            <div>
              <label htmlFor="prenom">{t("site.contact.firstName")}</label>
              <input id="prenom" type="text" autoComplete="given-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder={t("site.contact.firstName")} />
              {errors.firstName && <div className="err">{errors.firstName}</div>}
            </div>
            <div>
              <label htmlFor="nom">{t("site.contact.lastName")}</label>
              <input id="nom" type="text" autoComplete="family-name" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder={t("site.contact.lastName")} />
              {errors.lastName && <div className="err">{errors.lastName}</div>}
            </div>
          </div>
          <div className="form-row two">
            <div>
              <label htmlFor="email">{t("site.contact.emailField")}</label>
              <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email" />
              {errors.email && <div className="err">{errors.email}</div>}
            </div>
            <div>
              <label htmlFor="tel">{t("site.contact.phoneField")} <small>{t("site.contact.optional")}</small></label>
              <input id="tel" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="06 00 00 00 00" />
            </div>
          </div>
          <div className="form-row">
            <label htmlFor="sujet">{t("site.contact.subject")}</label>
            <select id="sujet" value={subject} onChange={(e) => setSubject(e.target.value as Subject)}>
              <option value="">{t("site.contact.subjectPlaceholder")}</option>
              {SUBJECTS.map((s) => <option key={s} value={s}>{t(`site.contact.subjects.${s}`)}</option>)}
            </select>
            {errors.subject && <div className="err">{errors.subject}</div>}
          </div>
          <div className="form-row">
            <label htmlFor="msg">{t("site.contact.message")}</label>
            <textarea id="msg" value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t("site.contact.messagePlaceholder")} />
            {errors.message && <div className="err">{errors.message}</div>}
          </div>

          <label className="form-check">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>{t("site.contact.consent")}</span>
          </label>
          {errors.consent && <div className="err" style={{ marginTop: -20, marginBottom: 20 }}>{errors.consent}</div>}

          <div className="form-actions">
            <button type="submit" className="btn" disabled={status === "submitting"}>
              {status === "submitting" ? t("site.contact.sending") : t("site.contact.send")}
            </button>
            <span className="hint">{t("site.contact.hint")}</span>
          </div>

          {status === "success" && <div className="form-status" role="status">{t("site.contact.success")}</div>}
          {status === "error" && <div className="form-status error" role="alert">{t("site.contact.error", { email: CONTACT.email })}</div>}
        </form>
      </section>

      <section className="map-band">
        <div className="inner">
          <SectionHead eyebrow={t("site.contact.mapEyebrow")} title={t("site.contact.mapTitle")} text={t("site.contact.mapText")} />
          <div className="map reveal">
            <iframe src={CONTACT.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Carte du sanctuaire" />
          </div>
          <div className="reveal" style={{ textAlign: "center", marginTop: 20 }}>
            <a className="more" href={CONTACT.mapLink} target="_blank" rel="noreferrer">{t("site.contact.mapOpen")}</a>
          </div>
        </div>
      </section>

      <section className="intention">
        <div className="eyebrow centered">{t("site.contact.intentionEyebrow")}</div>
        <h2>{em(t("site.contact.intentionTitle"))}</h2>
        <p>{t("site.contact.intentionText")}</p>
        <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(t("site.contact.subjects.intention"))}`} className="btn on-dark">{t("site.contact.intentionCta")}</a>
      </section>
    </>
  );
}
