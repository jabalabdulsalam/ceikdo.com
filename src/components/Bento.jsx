import { FiArrowUpRight } from "react-icons/fi";
import { Container, Eyebrow, LocaleLink, pressable } from "./ui.jsx";
import { SocialIcon, TechIcon, hasTechIcon } from "./icons.jsx";
import { profile } from "../data/profile.js";
import { stack } from "../data/portfolio.js";
import { useContent } from "../content.jsx";
import { useT } from "../i18n/messages.js";

export const Arrow = () => (
  <span
    aria-hidden='true'
    className='grid size-12 shrink-0 place-items-center rounded-full border border-line text-xl text-ink transition group-hover:bg-ink group-hover:text-paper'
  >
    <FiArrowUpRight />
  </span>
);

const CardFooter = ({ eyebrow, title, as: Title = "h2" }) => (
  <div className='mt-auto flex items-end justify-between gap-4'>
    <div className='min-w-0'>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Title className='mt-1 text-2xl font-medium'>{title}</Title>
    </div>
    <Arrow />
  </div>
);

export function LinkCard({ to, eyebrow, title, children, className = "" }) {
  return (
    <LocaleLink to={to} className={`card group flex flex-col gap-6 p-6 sm:p-8 ${pressable} ${className}`}>
      <div className='flex flex-1 items-center justify-center'>{children}</div>
      <CardFooter eyebrow={eyebrow} title={title} />
    </LocaleLink>
  );
}

const techIcons = stack.flatMap((g) => g.items).filter(hasTechIcon).slice(0, 4);

export function CredentialsCard() {
  const t = useT();
  return (
    <LinkCard to='/about' eyebrow={t("home.card.credentials.eyebrow")} title={t("home.card.credentials.title")}>
      <ul className='flex gap-4 py-4 text-ink'>
        {techIcons.map((name) => (
          <li key={name} title={name}>
            <TechIcon name={name} className='size-8' />
          </li>
        ))}
      </ul>
    </LinkCard>
  );
}

export function ProjectsCard() {
  const t = useT();
  const { projects } = useContent();
  const image = projects.find((p) => p.image)?.image;
  return (
    <LinkCard to='/projects' eyebrow={t("home.card.projects.eyebrow")} title={t("nav.projects")}>
      {image && (
        <img src={image} alt='' loading='lazy' className='aspect-video w-full max-w-60 rounded-xl object-cover object-top' />
      )}
    </LinkCard>
  );
}

export function ProfilesCard() {
  const t = useT();
  return (
    <div className='card flex flex-col gap-6 p-6 sm:p-8'>
      <ul className='card flex flex-1 flex-wrap content-center items-center justify-center gap-2 rounded-3xl p-4'>
        {profile.socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={s.label}
              title={s.label}
              className='grid size-11 place-items-center rounded-full border border-line bg-paper text-ink transition hover:bg-brand'
            >
              <SocialIcon name={s.label} />
            </a>
          </li>
        ))}
      </ul>
      <LocaleLink to='/contact' className='group mt-auto block'>
        <CardFooter eyebrow={t("hero.follow")} title={t("home.card.profiles.title")} />
      </LocaleLink>
    </div>
  );
}

export function WorkTogetherCard() {
  const t = useT();
  return (
    <LocaleLink to='/contact' className={`card group flex flex-col justify-between gap-8 p-8 sm:p-10 ${pressable}`}>
      <span aria-hidden='true' className='text-4xl text-ink'>✦</span>
      <div className='flex items-end justify-between gap-4'>
        <h2 className='text-4xl font-medium leading-tight'>
          {t("cta.work.lead")}
          <br />
          <span className='text-muted'>{t("cta.work.tail")}</span>
        </h2>
        <Arrow />
      </div>
    </LocaleLink>
  );
}

export function ClosingCards({ last = <CredentialsCard /> }) {
  return (
    <Container className='grid gap-6 pb-16 md:grid-cols-3'>
      <ProfilesCard />
      <WorkTogetherCard />
      {last}
    </Container>
  );
}
