import { experience } from "../data/portfolio.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function Experience() {
  const t = useT();
  const lang = useLang();
  return (
    <section>
      <h2 className='text-2xl font-semibold'>{t("experience.title")}</h2>
      <ol className='mt-6 space-y-6'>
        {experience.map((e) => (
          <li key={pick(e.title, "en")}>
            <p className='text-sm font-medium text-brand'>{pick(e.period, lang)}</p>
            <h3 className='mt-1 text-lg font-semibold'>{pick(e.title, lang)}</h3>
            <p className='text-sm text-ink'>{pick(e.place, lang)}</p>
            <p className='mt-2 text-sm leading-relaxed'>{pick(e.summary, lang)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
