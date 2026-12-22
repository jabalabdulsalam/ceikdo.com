import { experience } from "../data/portfolio.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function Experience() {
  const t = useT();
  const lang = useLang();
  return (
    <section className='card p-8 sm:p-10'>
      <h2 className='text-xs uppercase tracking-[0.08em] text-muted'>{t("experience.title")}</h2>
      <ol className='mt-6 space-y-8'>
        {experience.map((e) => (
          <li key={pick(e.title, "en")}>
            <p className='text-xs text-muted'>{pick(e.period, lang)}</p>
            <h3 className='mt-1 text-xl font-medium'>{pick(e.title, lang)}</h3>
            <p className='text-sm'>{pick(e.place, lang)}</p>
            <p className='mt-3 text-sm leading-relaxed'>{pick(e.summary, lang)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
