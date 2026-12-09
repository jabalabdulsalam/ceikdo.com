import { Section, SectionHeading, Tag, rainbowBorder } from "./ui.jsx";
import { TechIcon, hasTechIcon } from "./icons.jsx";
import { stack } from "../data/portfolio.js";

export default function Stack() {
  return (
    <Section>
      <SectionHeading
        title='Technologies I Use'
        description='The technology stack I use for professional projects'
      />

      <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3'>
        {stack.map((g, i) => (
          <div key={g.group} className={`rounded-xs border-2 bg-white p-6 shadow-hard ${rainbowBorder(i)}`}>
            <h3 className='font-medium uppercase'>{g.group}</h3>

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
