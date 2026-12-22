import { Container, PageHeader } from "../components/ui.jsx";
import { ClosingCards } from "../components/Bento.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { useContent } from "../content.jsx";
import { useT } from "../i18n/messages.js";

export default function Projects() {
  const t = useT();
  const { projects } = useContent();
  return (
    <>
      <PageHeader title={t("projects.title")} description={t("projects.desc")} />
      <Container className='grid gap-6 pb-6 md:grid-cols-2'>
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </Container>
      <ClosingCards />
    </>
  );
}
