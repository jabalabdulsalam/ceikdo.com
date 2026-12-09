import { Section, SectionHeading, Tag, rainbowBorder } from "./ui.jsx";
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

      <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3'>
        {stack.map((g, i) => (
          <div key={pick(g.group, "en")} className={`rounded-xs border-2 bg-white p-6 shadow-hard ${rainbowBorder(i)}`}>
            <h3 className='font-medium uppercase'>{pick(g.group, lang)}</h3>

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
