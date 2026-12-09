import { PageHeader, Section } from "../components/ui.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/portfolio.js";

export default function Projects() {
  return (
    <>
      <PageHeader
        eyebrow='Portfolio'
        title='Projects'
        description='Client projects and personal projects I have developed.'
      />
      <Section tone='white'>
        <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
        </div>
      </Section>
    </>
  );
}
