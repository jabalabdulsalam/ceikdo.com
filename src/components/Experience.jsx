import { Section, SectionHeading } from "./ui.jsx";
import { experience } from "../data/portfolio.js";

export default function Experience() {
  return (
    <Section>
      <SectionHeading
        title='Experience'
        description='My professional journey in government service and web development, combining technical expertise with practical experience to build effective digital solutions.'
      />
      <ol className='space-y-10 border-l-2 border-ink pl-7'>
        {experience.map((e) => (
          <li key={e.title} className='relative'>
            <span className='absolute -left-[2.2rem] top-1 size-3.5 border-2 border-ink bg-sky' />
            <p className='text-xs uppercase text-muted'>{e.period}</p>
            <h3 className='mt-1 text-lg font-medium uppercase'>{e.title}</h3>
            <p className='text-sm text-muted'>{e.place}</p>
            <p className='mt-3 max-w-2xl text-sm leading-relaxed'>{e.summary}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
