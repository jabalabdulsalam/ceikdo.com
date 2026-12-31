import { education } from "../data/portfolio.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function Education() {
  const t = useT();
  const lang = useLang();
  return (
    <section>
      <h2 className='text-2xl font-semibold'>{t("education.title")}</h2>
      <ol className='mt-6 space-y-6'>
        {education.map((e) => (
          <li key={e.institution + e.period}>
            <p className='text-sm font-medium text-brand'>{pick(e.period, lang)}</p>
            <h3 className='mt-1 text-lg font-semibold'>{pick(e.degree, lang)}</h3>
            <p className='text-sm text-ink'>{e.institution}</p>
            <p className='mt-2 text-sm leading-relaxed'>{pick(e.summary, lang)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
