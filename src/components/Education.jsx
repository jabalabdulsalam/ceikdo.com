import { Section, SectionHeading } from "./ui.jsx";
import { education } from "../data/portfolio.js";

export default function Education() {
  return (
    <Section>
      <SectionHeading
        title='Education'
        description='Education that has shaped the way I build systems.'
      />
      <ol className='space-y-10 border-l border-white/15 pl-7'>
        {education.map((e) => (
          <li key={e.degree} className='relative'>
            <span className='absolute -left-[2.1rem] top-1.5 size-3 rounded-full bg-pulse-soft' />
            <p className='text-sm text-white/60'>{e.period}</p>
            <h3 className='mt-1 text-lg font-medium'>{e.degree}</h3>
            <p className='text-sm text-white/60'>{e.institution}</p>
            <p className='mt-3 max-w-2xl text-white/70'>{e.summary}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
