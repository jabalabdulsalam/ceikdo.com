import Hero from "../components/Hero.jsx";
import Marquee from "../components/Marquee.jsx";
import Stack from "../components/Stack.jsx";
import Experience from "../components/Experience.jsx";
import ServiceGrid from "../components/ServiceGrid.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import Cta from "../components/Cta.jsx";
import { Section, SectionHeading } from "../components/ui.jsx";
import { stack } from "../data/portfolio.js";
import { useContent } from "../content.jsx";
import { profile } from "../data/profile.js";
import { pick, useLang } from "../i18n/lang.js";
import Education from "../components/Education.jsx";
import { useT } from "../i18n/messages.js";

const techItems = [...new Set(stack.flatMap((g) => g.items))].slice(0, 8);

export default function Home() {
  const t = useT();
  const lang = useLang();
  const { projects, articles } = useContent();
  return (
    <>
      <Hero />
      <Marquee items={[pick(profile.status, lang), ...techItems]} />

      <Section tone='white'>
        <SectionHeading
          title={t("home.services.title")}
          description={t("home.services.desc")}
          to='/service'
          linkLabel={t("common.viewAll")}
        />
        <ServiceGrid />
      </Section>

      <Stack />

      <Section tone='white'>
        <SectionHeading
          title={t("home.projects.title")}
          description={t("home.projects.desc")}
          linkLabel={t("common.viewAll")}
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
          title={t("home.articles.title")}
          description={t("home.articles.desc")}
          linkLabel={t("common.viewAll")}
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
