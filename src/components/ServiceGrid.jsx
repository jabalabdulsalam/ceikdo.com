import { services } from "../data/portfolio.js";

export default function ServiceGrid() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {services.map((s) => (
        <div key={s.title} className="flex flex-col rounded-xs border-2 border-ink bg-paper p-6 shadow-hard">
          <h3 className="text-lg font-medium uppercase">{s.title}</h3>
          <p className="mt-2 text-sm text-muted">{s.description}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {s.features.map((f) => <li key={f}>✓ {f}</li>)}
          </ul>
          <p className="mt-auto border-t-2 border-ink pt-4 font-semibold">{s.price}</p>
        </div>
      ))}
    </div>
  );
}
