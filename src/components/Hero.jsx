import { Button, Container } from "./ui.jsx";
import { profile } from "../data/profile.js";
import { useContent } from "../content.jsx";
import { getStats } from "../data/stats.js";
import SocialLinks from "./SocialLinks.jsx";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function Hero() {
  const lang = useLang();
  const t = useT();
  const { status, projects, services, articles } = useContent();
  const stats = getStats({ projects, services, articles, careerStart: profile.careerStart });
  return (
    <section className='bg-paper'>
      <Container className='grid items-center gap-14 py-16 md:grid-cols-[1.2fr_1fr] md:py-24'>
        <div>
          <p className='mb-6 inline-flex rounded-xs border-2 border-ink bg-canary px-2 py-1 text-xs font-semibold uppercase'>
            {pick(profile.status, lang)}
          </p>
          <p className='mb-4 text-lg'>{t("hero.greeting")}</p>
          <h1 className='text-3xl font-light uppercase leading-[1.1] sm:text-[44px]'>{t("hero.headline")}</h1>
          <p className='mt-6 max-w-xl leading-relaxed text-muted'>{t("hero.sub")}</p>
          <div className='mt-8 flex flex-wrap gap-4'>
            <Button href={profile.whatsapp} target='_blank' rel='noopener noreferrer'>
              {t("hero.whatsapp")}
            </Button>
            <Button to='/projects' variant='ghost'>
              {t("hero.seeWork")}
            </Button>
          </div>
        </div>

        <div className='relative mx-auto w-full max-w-sm border-2 border-ink bg-white p-3 shadow-hard md:ml-auto'>
          <img
            src={profile.photo}
            alt={t("hero.photoAlt")}
            width='640'
            height='640'
            fetchPriority='high'
            className='aspect-square w-full border-2 border-ink bg-paper object-cover object-top'
          />
          <div className='absolute -bottom-5 left-5 border-2 border-ink bg-white px-3 py-2'>
            <p className='text-sm font-semibold'>{profile.name}</p>
            <p className='text-xs text-muted'>{profile.role}</p>
          </div>
        </div>
      </Container>

      <Container className='pb-12'>
        <dl className='grid grid-cols-2 gap-4 md:grid-cols-4'>
          {stats.map((s) => (
            <div key={s.labelKey} className='flex flex-col-reverse gap-1 border-2 border-ink bg-white p-5'>
              <dt className='text-xs uppercase text-muted'>{t(s.labelKey)}</dt>
              <dd className='text-[40px] font-light leading-none'>{status === "loading" && s.labelKey !== "stats.years" ? "–" : s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <div className='border-t-2 border-ink'>
        <Container className='flex flex-wrap items-center gap-x-4 gap-y-3 py-4 text-sm'>
          <span className='font-medium uppercase'>{t("hero.follow")}</span>
          <SocialLinks />
        </Container>
      </div>
    </section>
  );
}
