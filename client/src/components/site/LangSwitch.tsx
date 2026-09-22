import { useLanguage } from "@/context/LanguageContext";
import { LANGUAGES } from "@/lib/utils";

export default function LangSwitch({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  return (
    <div className={`lang ${className}`.trim()} aria-label="Language">
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLanguage(l.code)}
          className={language === l.code ? "active" : ""}
          aria-pressed={language === l.code}
          lang={l.code}
        >
          {l.code}
        </button>
      ))}
    </div>
  );
}
