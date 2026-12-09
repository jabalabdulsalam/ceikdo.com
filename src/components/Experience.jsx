import { Section, SectionHeading } from "./ui.jsx";
import { experience } from "../data/portfolio.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function Experience() {
  const t = useT();
  const lang = useLang();
  return (
    <Section>
      <SectionHeading
        title={t("experience.title")}
        description={t("experience.desc")}
      />
      <ol className='space-y-10 border-l-2 border-ink pl-7'>
        {experience.map((e) => (
          <li key={pick(e.title, "en")} className='relative'>
            <span className='absolute -left-[2.2rem] top-1 size-3.5 border-2 border-ink bg-brand' />
            <p className='text-xs uppercase text-muted'>{pick(e.period, lang)}</p>
            <h3 className='mt-1 text-lg font-medium uppercase'>{pick(e.title, lang)}</h3>
            <p className='text-sm text-muted'>{pick(e.place, lang)}</p>
            <p className='mt-3 max-w-2xl text-sm leading-relaxed'>{pick(e.summary, lang)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
