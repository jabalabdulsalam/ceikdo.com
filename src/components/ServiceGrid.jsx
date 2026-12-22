import { useContent } from "../content.jsx";
import { pick, useLang } from "../i18n/lang.js";

export default function ServiceGrid() {
  const lang = useLang();
  const { services } = useContent();
  return (
    <div className="card grid gap-10 p-8 sm:p-10 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <div key={s.id} className="flex flex-col">
          <h2 className="text-xl font-medium">{pick(s.title, lang)}</h2>
          <p className="mt-2 text-sm text-muted">{pick(s.description, lang)}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {s.features.map((f) => <li key={pick(f, "en")}>✓ {pick(f, lang)}</li>)}
          </ul>
          <p className="mt-auto border-t border-line pt-4 font-semibold">{pick(s.price, lang)}</p>
        </div>
      ))}
    </div>
  );
}
