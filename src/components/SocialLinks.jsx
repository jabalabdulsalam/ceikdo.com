import { SocialIcon } from "./icons.jsx";
import { profile } from "../data/profile.js";

export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {profile.socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={s.label}
            title={s.label}
            className='grid size-10 place-items-center rounded-lg border border-line text-muted transition hover:text-brand'
          >
            <SocialIcon name={s.label} className='size-5' />
          </a>
        </li>
      ))}
    </ul>
  );
}
