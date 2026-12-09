import { Section, SectionHeading } from "./ui.jsx";
import { education } from "../data/portfolio.js";

export default function Education() {
  return (
    <Section>
      <SectionHeading
        title='Education'
        description='Education that has shaped the way I build systems.'
      />
      <ol className='space-y-10 border-l-2 border-ink pl-7'>
        {education.map((e) => (
          <li key={e.degree} className='relative'>
            <span className='absolute -left-[2.2rem] top-1 size-3.5 border-2 border-ink bg-sky' />
            <p className='text-xs uppercase text-muted'>{e.period}</p>
            <h3 className='mt-1 text-lg font-medium uppercase'>{e.degree}</h3>
            <p className='text-sm text-muted'>{e.institution}</p>
            <p className='mt-3 max-w-2xl text-sm leading-relaxed'>{e.summary}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
