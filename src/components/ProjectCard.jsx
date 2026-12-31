import { useState } from "react";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function ProjectCard({ project, as: Heading = "h2" }) {
  const t = useT();
  const lang = useLang();
  const title = pick(project.title, lang);
  const [imageError, setImageError] = useState(false);

  return (
    <article className='group relative'>
      <div className='relative aspect-video overflow-hidden rounded-xl bg-paper'>
        {project.image && !imageError ? (
          <img
            src={project.image}
            alt={`${t("project.screenshot")} ${title}`}
            loading='lazy'
            decoding='async'
            onError={() => setImageError(true)}
            className='size-full object-cover object-top transition duration-500 group-hover:scale-105 motion-reduce:transition-none'
          />
        ) : (
          <div className='grid size-full place-items-center bg-paper text-5xl font-light text-muted'>
            {title?.charAt(0) ?? "P"}
          </div>
        )}
        <span className='absolute bottom-3 left-3 rounded-md bg-card px-2 py-1 text-xs text-brand shadow-sm'>
          {pick(project.category, lang)}
        </span>
      </div>
      <p className='mt-4 text-sm text-muted'>{project.period}</p>
      <Heading className='mt-1 text-xl font-semibold transition group-hover:text-brand'>
        {project.url ? (
          <a
            href={project.url}
            target='_blank'
            rel='noopener noreferrer'
            className='after:absolute after:inset-0 after:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink'
          >
            {title}
          </a>
        ) : (
          title
        )}
      </Heading>
      <p className='mt-1 text-sm text-muted'>{pick(project.description, lang)}</p>
    </article>
  );
}
