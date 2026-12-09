import Hero from "../components/Hero.jsx";
import Marquee from "../components/Marquee.jsx";
import Stack from "../components/Stack.jsx";
import Experience from "../components/Experience.jsx";
import ServiceGrid from "../components/ServiceGrid.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import Cta from "../components/Cta.jsx";
import { Section, SectionHeading } from "../components/ui.jsx";
import { articles, projects, stack } from "../data/portfolio.js";
import { profile } from "../data/profile.js";
import { pick, useLang } from "../i18n/lang.js";
import Education from "../components/Education.jsx";

const techItems = [...new Set(stack.flatMap((g) => g.items))].slice(0, 8);

export default function Home() {
  const lang = useLang();
  return (
    <>
      <Hero />
      <Marquee items={[pick(profile.status, lang), ...techItems]} />

      <Section tone='white'>
        <SectionHeading
          title='Services & Pricing'
          description='Explore the services I offer to help bring your ideas to life.'
          to='/service'
          linkLabel='View All'
        />
        <ServiceGrid />
      </Section>

      <Stack />

      <Section tone='white'>
        <SectionHeading
          title='Featured Projects'
          description='A selection of digital solutions and projects I have worked on.'
          to='/projects'
        />
        <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      <Experience />

      <Education />

      <Section tone='white'>
        <SectionHeading
          title='Articles'
          description='Practical insights and lessons learned from building software.'
          to='/articles'
        />
        <div className='grid gap-8 md:grid-cols-3'>
          {articles.slice(0, 3).map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </Section>

      <Cta />
    </>
  );
}
