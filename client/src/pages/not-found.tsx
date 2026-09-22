import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { em } from "@/lib/em";

export default function NotFound() {
  const { t } = useTranslation();
  const [location] = useLocation();
  const isAdmin = location.startsWith("/admin");

  if (isAdmin) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">404</h1>
          <Link href="/admin" className="text-sm text-gray-600 underline">Retour à l'administration</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="plain-page" style={{ textAlign: "center" }}>
      <div className="eyebrow centered" style={{ marginBottom: 24 }}>{t("site.notFound.eyebrow")}</div>
      <h1>{em(t("site.notFound.title"))}</h1>
      <p className="lede" style={{ margin: "0 auto 32px" }}>{t("site.notFound.text")}</p>
      <Link href="/" className="btn">{t("site.notFound.cta")}</Link>
    </div>
  );
}
