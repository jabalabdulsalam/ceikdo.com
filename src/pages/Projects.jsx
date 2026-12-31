import { Page } from "../components/Bento.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { useContent } from "../content.jsx";
import { useT } from "../i18n/messages.js";

export default function Projects() {
  const t = useT();
  const { projects } = useContent();
  return (
    <Page title={t("projects.title")} description={t("projects.desc")}>
      <div className='grid gap-x-6 gap-y-10 md:grid-cols-2'>
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Page>
  );
}
