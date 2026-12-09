import { Button, Container } from "./ui.jsx";
import { profile } from "../data/profile.js";
import { articles, projects, services } from "../data/portfolio.js";
import { getStats } from "../data/stats.js";
import SocialLinks from "./SocialLinks.jsx";

const stats = getStats({ projects, services, articles, careerStart: profile.careerStart });

export default function Hero() {
  return (
    <section className='flex min-h-[calc(100svh-4rem)] flex-col'>
      <Container className='grid flex-1 items-center gap-12 py-12 md:grid-cols-2'>
        <div>
          <p className='mb-6 inline-flex items-center gap-2 rounded-full bg-ink-deep px-3 py-1.5 text-xs text-white/80'>
            <span className='size-2 rounded-full bg-pulse' />
            {profile.status}
          </p>
          <h1 className='text-5xl font-medium leading-[1.1] tracking-tight sm:text-[64px]'>
            {profile.name}
          </h1>
          <p className='mt-4 text-xl text-white/80'>{profile.role}</p>
          <p className='mt-5 max-w-xl text-lg leading-relaxed text-white/70'>{profile.summary}</p>
          <div className='mt-8 flex flex-wrap gap-3'>
            <Button to='/projects'>View Projects</Button>
            <Button to='/contact' variant='ghost'>
              Contact Me
            </Button>
          </div>
        </div>
        <div className='mx-auto w-full max-w-sm rounded-[32px] bg-ink-deep p-3 md:ml-auto md:rounded-panel md:p-4'>
          <img
            src={profile.photo}
            alt={`Foto ${profile.name}`}
            width='640'
            height='800'
            fetchPriority='high'
            className='aspect-[4/5] w-full rounded-[24px] object-cover md:rounded-[48px]'
          />
        </div>
      </Container>

      <Container className='pb-12'>
        <dl className='grid grid-cols-2 gap-8 md:grid-cols-4'>
          {stats.map((s) => (
            <div key={s.label} className='flex flex-col-reverse gap-2'>
              <dt className='text-xs uppercase tracking-[0.05em] text-white/60'>{s.label}</dt>
              <dd className='text-5xl font-medium text-pulse'>{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <div className='border-t border-white/10'>
        <Container className='flex flex-wrap items-center gap-x-6 gap-y-3 py-5 text-sm'>
          <span className='text-white/80'>Follow me</span>
          <SocialLinks />
        </Container>
      </div>
    </section>
  );
}
