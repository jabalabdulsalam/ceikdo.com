import { services } from "../data/portfolio.js";

export default function ServiceGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {services.map((s) => (
        <div key={s.title} className="flex flex-col rounded-card border border-fog bg-white p-6 text-ink">
          <h3 className="text-lg font-medium">{s.title}</h3>
          <p className="mt-2 text-graphite">{s.description}</p>
          <ul className="mt-4 space-y-2 text-sm text-graphite">
            {s.features.map((f) => <li key={f}>✓ {f}</li>)}
          </ul>
          <p className="mt-auto pt-6 font-medium text-ink">{s.price}</p>
        </div>
      ))}
    </div>
  );
}
