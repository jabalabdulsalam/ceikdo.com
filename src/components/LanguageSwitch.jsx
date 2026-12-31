import { Link, useLocation } from "react-router-dom";
import { langFromPath, switchPath } from "../i18n/lang.js";

const options = [
  { lang: "id", label: "ID", aria: "Baca dalam Bahasa Indonesia" },
  { lang: "en", label: "EN", aria: "Read in English" },
];

export default function LanguageSwitch({ className = "" }) {
  const { pathname } = useLocation();
  const current = langFromPath(pathname);

  return (
    <div className={`flex overflow-hidden rounded-lg border border-line text-xs font-medium ${className}`}>
      {options.map((o, i) => {
        const cls = `px-2.5 py-1.5 ${i > 0 ? "border-l border-line" : ""}`;
        return o.lang === current ? (
          <span key={o.lang} aria-current='true' className={`${cls} bg-brand text-white`}>
            {o.label}
          </span>
        ) : (
          <Link
            key={o.lang}
            to={switchPath(pathname)}
            hrefLang={o.lang}
            lang={o.lang}
            aria-label={o.aria}
            className={`${cls} bg-card text-muted hover:bg-paper hover:text-ink`}
          >
            {o.label}
          </Link>
        );
      })}
    </div>
  );
}
