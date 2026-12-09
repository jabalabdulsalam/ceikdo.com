import { useState } from "react";
import { Tag } from "./ui.jsx";
import { TechIcon, hasTechIcon } from "./icons.jsx";

export default function ProjectCard({ project }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className='group flex flex-col overflow-hidden rounded-card border border-fog bg-white text-ink transition duration-300 hover:border-stone hover:shadow-soft'>
      {/* Project Image */}
      <div className='relative aspect-video overflow-hidden bg-mint'>
        {project.image && !imageError ? (
          <img
            src={project.image}
            alt={`Screenshot ${project.title}`}
            loading='lazy'
            decoding='async'
            onError={() => setImageError(true)}
            className='size-full object-cover object-top transition duration-500 group-hover:scale-105'
          />
        ) : (
          <div className='grid size-full place-items-center bg-mint text-5xl font-medium text-ink/30'>
            {project.title?.charAt(0) ?? "P"}
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className='flex flex-1 flex-col p-6'>
        <p className='text-sm text-graphite'>
          <span className='font-medium text-ink'>{project.category}</span>
          <span className='mx-1.5'>/</span>
          {project.period}
        </p>

        <h3 className='mt-2 text-xl font-medium'>
          {project.url ? (
            <a
              href={project.url}
              target='_blank'
              rel='noopener noreferrer'
              className='underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink'
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>

        <p className='mt-2 text-graphite'>{project.description}</p>

        {/* Technology Stack */}
        <ul className='mt-auto flex flex-wrap items-center gap-4 pt-5'>
          {project.tech.map((name) =>
            hasTechIcon(name) ? (
              <li key={name} title={name} className='text-graphite transition hover:text-ink'>
                <TechIcon name={name} className='size-6' />
                <span className='sr-only'>{name}</span>
              </li>
            ) : (
              <li key={name}>
                <Tag tone='light'>{name}</Tag>
              </li>
            ),
          )}
        </ul>
      </div>
    </article>
  );
}
