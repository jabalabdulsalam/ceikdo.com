import { useState } from "react";
import { Eyebrow, pressable } from "./ui.jsx";
import { Arrow } from "./Bento.jsx";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function ProjectCard({ project }) {
  const t = useT();
  const lang = useLang();
  const title = pick(project.title, lang);
  const [imageError, setImageError] = useState(false);

  return (
    <article className={`card group relative flex flex-col gap-6 p-5 ${project.url ? pressable : ""}`}>
      <div className='aspect-video overflow-hidden rounded-[20px] bg-paper'>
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

      <div className='flex items-end justify-between gap-4 px-2 pb-2'>
        <div className='min-w-0'>
          <Eyebrow>
            {pick(project.category, lang)} · {project.period}
          </Eyebrow>
          <h2 className='mt-1 text-2xl font-medium'>
            {project.url ? (
              <a
                href={project.url}
                target='_blank'
                rel='noopener noreferrer'
                className='after:absolute after:inset-0 after:rounded-[30px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink'
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h2>
          <p className='mt-2 text-sm'>{pick(project.description, lang)}</p>
        </div>
        {project.url && <Arrow />}
      </div>
    </article>
  );
}
