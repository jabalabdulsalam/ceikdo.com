import { useState } from "react";
import { Tag, rainbow } from "./ui.jsx";
import { TechIcon, hasTechIcon } from "./icons.jsx";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function ProjectCard({ project }) {
  const t = useT();
  const lang = useLang();
  const title = pick(project.title, lang);
  const [imageError, setImageError] = useState(false);

  return (
    <article className='group flex flex-col overflow-hidden rounded-xs border-2 border-ink bg-paper shadow-hard'>
      {/* Project Image */}
      <div className='relative aspect-video overflow-hidden border-b-2 border-ink bg-paper'>
        {project.image && !imageError ? (
          <img
            src={project.image}
            alt={`${t("project.screenshot")} ${title}`}
            loading='lazy'
            decoding='async'
            onError={() => setImageError(true)}
            className='size-full object-cover object-top'
          />
        ) : (
          <div className='grid size-full place-items-center bg-paper text-5xl font-light text-muted'>
            {title?.charAt(0) ?? "P"}
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className='flex flex-1 flex-col p-6'>
        <p className='text-xs uppercase text-muted'>
          <span className='font-semibold text-ink'>{pick(project.category, lang)}</span>
          <span className='mx-1.5'>/</span>
          {project.period}
        </p>

        <h3 className='mt-2 text-lg font-medium uppercase'>
          {project.url ? (
            <a
              href={project.url}
              target='_blank'
              rel='noopener noreferrer'
              className='underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink'
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        <p className='mt-2 text-sm text-muted'>{pick(project.description, lang)}</p>

        {/* Technology Stack */}
        <ul className='mt-auto flex flex-wrap items-center gap-4 pt-5'>
          {project.tech.map((name, i) =>
            hasTechIcon(name) ? (
              <li key={name} title={name} className='text-ink'>
                <TechIcon name={name} className='size-6' />
                <span className='sr-only'>{name}</span>
              </li>
            ) : (
              <li key={name}>
                <Tag accent={rainbow[i % rainbow.length]}>{name}</Tag>
              </li>
            ),
          )}
        </ul>
      </div>
    </article>
  );
}
