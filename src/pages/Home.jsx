import { Container, Eyebrow, LocaleLink, pressable } from "../components/ui.jsx";
import { Arrow, CredentialsCard, LinkCard, ProfilesCard, ProjectsCard, WorkTogetherCard } from "../components/Bento.jsx";
import Marquee from "../components/Marquee.jsx";
import { profile } from "../data/profile.js";
import { stack } from "../data/portfolio.js";
import { getStats } from "../data/stats.js";
import { useContent } from "../content.jsx";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

const techItems = [...new Set(stack.flatMap((g) => g.items))].slice(0, 8);

export default function Home() {
  const t = useT();
  const lang = useLang();
  const { status, projects, services, articles } = useContent();
  const stats = getStats({ projects, services, articles, careerStart: profile.careerStart });
  const latest = articles[0];

  return (
    <Container className='grid gap-6 py-10 md:py-16'>
      <div className='grid gap-6 lg:grid-cols-2'>
        <LocaleLink
          to='/about'
          className={`card group flex flex-col gap-8 p-8 sm:flex-row sm:items-center sm:p-10 ${pressable}`}
        >
          <img
            src={profile.photo}
            alt={t("hero.photoAlt")}
            width='640'
            height='640'
            fetchPriority='high'
            className='aspect-square w-40 shrink-0 rounded-[24px] bg-card object-cover object-top sm:w-48'
          />
          <div className='flex-1'>
            <Eyebrow>{profile.role}</Eyebrow>
            <h1 className='mt-2 text-4xl font-medium leading-tight'>{profile.name}.</h1>
            <p className='mt-3 leading-relaxed'>{t("hero.headline")}</p>
            <div className='mt-4 flex justify-end'>
              <Arrow />
            </div>
          </div>
        </LocaleLink>

        <div className='flex min-w-0 flex-col gap-6'>
          <Marquee items={[pick(profile.status, lang), ...techItems]} />
          <div className='grid flex-1 gap-6 sm:grid-cols-2'>
            <CredentialsCard />
            <ProjectsCard />
          </div>
        </div>
      </div>

      <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-[1fr_2fr_1fr]'>
        <LinkCard to='/articles' eyebrow={t("home.card.articles.eyebrow")} title={t("nav.articles")}>
          {latest && <p className='line-clamp-3 text-center text-lg text-ink'>“{pick(latest.title, lang)}”</p>}
        </LinkCard>
        <LinkCard to='/service' eyebrow={t("home.card.services.eyebrow")} title={t("home.services.title")}>
          <ul className='flex flex-wrap justify-center gap-3'>
            {services.map((s) => (
              <li key={s.id} className='rounded-full border border-line px-4 py-2 text-sm text-ink'>
                {pick(s.title, lang)}
              </li>
            ))}
          </ul>
        </LinkCard>
        <ProfilesCard />
      </div>

      <div className='grid gap-6 lg:grid-cols-2'>
        <dl className='card grid grid-cols-2 content-center gap-8 p-8 sm:grid-cols-4 sm:p-10'>
          {stats.map((s) => (
            <div key={s.labelKey} className='flex flex-col-reverse gap-2 text-center'>
              <dt className='text-xs uppercase'>{t(s.labelKey)}</dt>
              <dd className='text-4xl font-medium leading-none sm:text-5xl'>
                {status === "loading" && s.labelKey !== "stats.years" ? "–" : s.value}
              </dd>
            </div>
          ))}
        </dl>
        <WorkTogetherCard />
      </div>
    </Container>
  );
}
