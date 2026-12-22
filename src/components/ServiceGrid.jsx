import { useContent } from "../content.jsx";
import { pick, useLang } from "../i18n/lang.js";

export default function ServiceGrid() {
  const lang = useLang();
  const { services } = useContent();
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {services.map((s) => (
        <div key={s.id} className="flex flex-col rounded-xs border-2 border-ink bg-paper p-6 shadow-hard">
          <h3 className="text-lg font-medium uppercase">{pick(s.title, lang)}</h3>
          <p className="mt-2 text-sm text-muted">{pick(s.description, lang)}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {s.features.map((f) => <li key={pick(f, "en")}>✓ {pick(f, lang)}</li>)}
          </ul>
          <p className="mt-auto border-t-2 border-ink pt-4 font-semibold">{pick(s.price, lang)}</p>
        </div>
      ))}
    </div>
  );
}
