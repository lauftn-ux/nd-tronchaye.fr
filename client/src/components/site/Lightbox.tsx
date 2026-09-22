import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function Lightbox({ src, title, onClose }: { src: string; title: string; onClose: () => void }) {
  const { t } = useTranslation();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <button type="button" className="close" onClick={onClose}>{t("site.gallery.close")} ×</button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={title} />
        <figcaption>{title}</figcaption>
      </figure>
    </div>
  );
}
