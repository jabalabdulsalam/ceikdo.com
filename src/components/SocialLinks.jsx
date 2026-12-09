import { SocialIcon } from "./icons.jsx";
import { profile } from "../data/profile.js";

export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {profile.socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={s.label}
            title={s.label}
            className='block rounded-xs border-2 border-transparent p-1.5 text-ink transition hover:border-ink hover:bg-brand hover:text-white'
          >
            <SocialIcon name={s.label} />
          </a>
        </li>
      ))}
    </ul>
  );
}
