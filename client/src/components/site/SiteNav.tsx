import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import LangSwitch from "./LangSwitch";

const ITEMS: { href: string; key: string; match: string[]; prefix?: string }[] = [
  { href: "/", key: "home", match: ["/"] },
  { href: "/actualites", key: "news", match: ["/actualites", "/news"], prefix: "/events/" },
  { href: "/histoire", key: "history", match: ["/histoire", "/history"] },
  { href: "/horaires", key: "schedule", match: ["/horaires", "/calendar", "/calendrier"] },
  { href: "/sacrements", key: "sacraments", match: ["/sacrements"] },
  { href: "/galerie", key: "gallery", match: ["/galerie", "/gallery"] },
  { href: "/contact", key: "contact", match: ["/contact"] },
];

export default function SiteNav() {
  const [location] = useLocation();
  const { t } = useTranslation();
  const isHome = location === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => { setOpen(false); }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const cls = ["nav", !isHome ? "light" : scrolled ? "scrolled" : "", open ? "menu-open" : ""].filter(Boolean).join(" ");

  return (
    <div className={cls} id="nav">
      <Link href="/" className="brand" aria-label={t("site.brand.name")}>
        <img src="/LogoNdT.png" alt="" className="logo" width={44} height={44} />
        <span className="brand-txt">
          {t("site.brand.name")}
          <small>{t("site.brand.tagline")}</small>
        </span>
      </Link>

      <nav className="menu" aria-label="Navigation principale">
        {ITEMS.map((it) => (
          <Link key={it.key} href={it.href} className={it.match.includes(location) || (it.prefix && location.startsWith(it.prefix)) ? "active" : ""}>
            {t(`site.nav.${it.key}`)}
          </Link>
        ))}
        <LangSwitch className="lang-mobile" />
      </nav>

      <div className="nav-right">
        <LangSwitch />
        <Link href="/#don" className="cta-nav">{t("site.nav.donate")}</Link>
        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label={t("site.nav.menu")}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        />
      </div>
    </div>
  );
}
