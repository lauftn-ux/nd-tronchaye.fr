import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { apiRequest } from "@/lib/queryClient";
import { CONTACT } from "@/lib/site-data";
import LangSwitch from "./LangSwitch";

export default function SiteFooter() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");

  async function subscribe(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setState("busy");
    try {
      await apiRequest("POST", "/api/subscribe", { email });
      setState("ok");
      setEmail("");
    } catch {
      setState("err");
    }
  }

  return (
    <footer className="site-footer">
      <div className="foot-grid">
        <div className="lead">
          <span className="brand">
            <img src="/LogoNdT.png" alt="" className="logo" width={52} height={52} />
            <span className="brand-txt">
              {t("site.brand.name")}
              <small>{t("site.brand.tagline")}</small>
            </span>
          </span>
          <p>{t("site.footer.text")}</p>
        </div>
        <div>
          <h5>{t("site.footer.col1")}</h5>
          <Link href="/histoire">{t("site.nav.history")}</Link>
          <Link href="/horaires">{t("site.nav.schedule")}</Link>
          <Link href="/calendar">{t("site.nav.calendar")}</Link>
          <Link href="/sacrements">{t("site.nav.sacraments")}</Link>
          <Link href="/galerie">{t("site.nav.gallery")}</Link>
        </div>
        <div>
          <h5>{t("site.footer.col2")}</h5>
          <Link href="/contact?motif=intention">{t("site.footer.intentions")}</Link>
          <Link href="/#don">{t("site.footer.donate")}</Link>
          <Link href="/contact">{t("site.nav.contact")}</Link>
          <form className="foot-news" onSubmit={subscribe}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("site.footer.newsletterPlaceholder")}
              aria-label={t("site.footer.newsletter")}
            />
            <button type="submit" disabled={state === "busy"}>{t("site.footer.subscribe")}</button>
          </form>
          {state === "ok" && <p className="foot-news-msg">{t("site.footer.subscribed")}</p>}
          {state === "err" && <p className="foot-news-msg">{t("site.footer.subscribeError")}</p>}
        </div>
        <div>
          <h5>{t("site.footer.col3")}</h5>
          <p className="foot-line">{CONTACT.addressLine1}<br />{CONTACT.addressLine2}</p>
          <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
      </div>
      <div className="copy-foot">
        <span>{t("site.footer.copyright", { year: new Date().getFullYear() })}</span>
        <span>{t("site.footer.legal")}</span>
        <span style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <LangSwitch />
          <Link href="/admin-login" style={{ opacity: .6 }}>{t("site.footer.admin")}</Link>
        </span>
      </div>
    </footer>
  );
}
