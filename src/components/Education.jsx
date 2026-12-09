import { Section, SectionHeading } from "./ui.jsx";
import { education } from "../data/portfolio.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function Education() {
  const t = useT();
  const lang = useLang();
  return (
    <Section>
      <SectionHeading
        title={t("education.title")}
        description={t("education.desc")}
      />
      <ol className='space-y-10 border-l-2 border-ink pl-7'>
        {education.map((e) => (
          <li key={e.institution + e.period} className='relative'>
            <span className='absolute -left-[2.2rem] top-1 size-3.5 border-2 border-ink bg-brand' />
            <p className='text-xs uppercase text-muted'>{pick(e.period, lang)}</p>
            <h3 className='mt-1 text-lg font-medium uppercase'>{pick(e.degree, lang)}</h3>
            <p className='text-sm text-muted'>{e.institution}</p>
            <p className='mt-3 max-w-2xl text-sm leading-relaxed'>{pick(e.summary, lang)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
