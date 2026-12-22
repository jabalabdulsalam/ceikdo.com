import { PageHeader, Section } from "../components/ui.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { useContent } from "../content.jsx";
import { useT } from "../i18n/messages.js";

export default function Projects() {
  const t = useT();
  const { projects } = useContent();
  return (
    <>
      <PageHeader
        eyebrow={t("projects.eyebrow")}
        title={t("projects.title")}
        description={t("projects.desc")}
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
