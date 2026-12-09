import { Section, SectionHeading } from "./ui.jsx";
import { experience } from "../data/portfolio.js";

export default function Experience() {
  return (
    <Section>
      <SectionHeading
        title='Experience'
        description='My professional journey in government service and web development, combining technical expertise with practical experience to build effective digital solutions.'
      />
      <ol className='space-y-10 border-l border-white/15 pl-7'>
        {experience.map((e) => (
          <li key={e.title} className='relative'>
            <span className='absolute -left-[2.1rem] top-1.5 size-3 rounded-full bg-pulse-soft' />
            <p className='text-sm text-white/60'>{e.period}</p>
            <h3 className='mt-1 text-lg font-medium'>{e.title}</h3>
            <p className='text-sm text-white/60'>{e.place}</p>
            <p className='mt-3 max-w-2xl text-white/70'>{e.summary}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
