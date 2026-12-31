import { Section, SectionHeading, Tag, tile } from "./ui.jsx";
import { TechIcon, hasTechIcon } from "./icons.jsx";
import { stack } from "../data/portfolio.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function Stack() {
  const t = useT();
  const lang = useLang();
  return (
    <Section>
      <SectionHeading
        title={t("stack.title")}
        description={t("stack.desc")}
      />

      <div className='grid gap-4 sm:grid-cols-2'>
        {stack.map((g) => (
          <div key={pick(g.group, "en")} className={`p-6 ${tile}`}>
            <h3 className='font-semibold'>{pick(g.group, lang)}</h3>

            <ul className='mt-5 flex flex-wrap items-center gap-5'>
              {g.items.map((name) =>
                hasTechIcon(name) ? (
                  <li
                    key={name}
                    title={name}
                    className='text-ink'
                  >
                    <TechIcon name={name} className='size-8' />
                    <span className='sr-only'>{name}</span>
                  </li>
                ) : (
                  <li key={name}>
                    <Tag>{name}</Tag>
                  </li>
                ),
              )}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
