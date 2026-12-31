import { useState } from "react";
import { FiMapPin } from "react-icons/fi";
import { Button, Container, Eyebrow, Section, SectionHeading } from "../components/ui.jsx";
import { TechIcon } from "../components/icons.jsx";
import Marquee from "../components/Marquee.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import { profile } from "../data/profile.js";
import { stack } from "../data/portfolio.js";
import { useContent } from "../content.jsx";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

const allTools = stack.flatMap((g) => g.items);

function Hero() {
  const t = useT();
  const lang = useLang();
  return (
    <Container className='grid items-center gap-10 py-14 md:grid-cols-[1fr_auto] md:py-24'>
      <div>
        <Eyebrow>
          {profile.role} · {pick(profile.status, lang)}
        </Eyebrow>
        <h1 className='mt-4 text-5xl font-medium leading-tight sm:text-6xl'>{t("home.hero.greeting")}</h1>
        <p className='mt-6 max-w-xl text-lg leading-relaxed'>{t("hero.headline")}</p>
        <div className='mt-8 flex flex-wrap gap-3'>
          <Button to='/projects'>{t("home.hero.work")}</Button>
          <Button to='/contact' variant='ghost'>
            {t("nav.contactMe")}
          </Button>
        </div>
        <p className='mt-8 flex items-center gap-2 text-sm text-muted'>
          <FiMapPin aria-hidden='true' /> {profile.location}, Indonesia
        </p>
      </div>
      <img
        src={profile.photo}
        alt={t("hero.photoAlt")}
        width='640'
        height='640'
        fetchPriority='high'
        className='aspect-square w-56 rounded-[30px] border border-line bg-card object-cover object-top sm:w-72'
      />
    </Container>
  );
}

function Services() {
  const t = useT();
  const lang = useLang();
  const { services } = useContent();
  return (
    <Section>
      <SectionHeading title={t("home.services.title")} description={t("home.services.desc")} to='/service' linkLabel={t("home.services.all")} />
      <ol className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
        {services.map((s, i) => (
          <li key={s.id} className='card p-6'>
            <span className='text-sm text-muted'>{String(i + 1).padStart(2, "0")}</span>
            <h3 className='mt-3 text-xl font-medium'>{pick(s.title, lang)}</h3>
            <p className='mt-2 text-sm text-muted'>{pick(s.description, lang)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Reminder() {
  const t = useT();
  return (
    <Section>
      <figure className='card mx-auto max-w-3xl p-8 text-center sm:p-12'>
        <Eyebrow>{t("home.reminder.eyebrow")}</Eyebrow>
        <blockquote>
          <p lang='ar' dir='rtl' className='mt-6 text-3xl leading-loose text-ink sm:text-4xl'>
            فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا
          </p>
          <p className='mt-6 text-lg leading-relaxed'>“{t("home.reminder.text")}”</p>
        </blockquote>
        <figcaption className='mt-4 text-sm text-muted'>{t("home.reminder.source")}</figcaption>
      </figure>
    </Section>
  );
}

function Tools() {
  const t = useT();
  const lang = useLang();
  const [group, setGroup] = useState(null);
  const filters = [{ key: null, label: t("home.tools.all"), count: allTools.length }].concat(
    stack.map((g) => ({ key: pick(g.group, "en"), label: pick(g.group, lang), count: g.items.length })),
  );
  const tools = group ? stack.find((g) => pick(g.group, "en") === group).items : allTools;

  return (
    <Section>
      <SectionHeading title={t("stack.title")} description={t("stack.desc")} />
      <div className='flex flex-wrap gap-2'>
        {filters.map((f) => (
          <button
            key={f.label}
            type='button'
            aria-pressed={group === f.key}
            onClick={() => setGroup(f.key)}
            className={`rounded-2xl border border-line px-4 py-1.5 text-sm transition ${
              group === f.key ? "bg-brand text-white" : "bg-card text-ink hover:bg-brand-soft"
            }`}
          >
            {f.label} <span className='opacity-60'>{f.count}</span>
          </button>
        ))}
      </div>
      <ul className='mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5'>
        {tools.map((name) => (
          <li key={name} className='card flex items-center gap-3 p-4 text-ink'>
            <TechIcon name={name} className='size-6 shrink-0' />
            <span className='text-sm'>{name}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function LetsTalk() {
  const t = useT();
  return (
    <Section>
      <div className='card flex flex-col items-center gap-6 p-10 text-center sm:p-16'>
        <h2 className='text-4xl font-medium leading-tight sm:text-5xl'>
          {t("cta.work.lead")} <span className='text-muted'>{t("cta.work.tail")}</span>
        </h2>
        <p className='max-w-xl'>{t("contact.replyNote")}</p>
        <div className='flex flex-wrap justify-center gap-3'>
          <Button to='/contact'>{t("nav.contactMe")}</Button>
          <Button href={`mailto:${profile.email}`} variant='ghost'>
            {profile.email}
          </Button>
        </div>
        <SocialLinks />
      </div>
    </Section>
  );
}

export default function Home() {
  const t = useT();
  const { projects, articles } = useContent();

  return (
    <>
      <Hero />
      <Container>
        <Marquee items={allTools} />
      </Container>

      <Section>
        <SectionHeading title={t("home.work.title")} description={t("home.work.desc")} to='/projects' linkLabel={t("home.work.all")} />
        <div className='grid gap-6 md:grid-cols-2'>
          {projects.slice(0, 6).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      <Services />
      <Reminder />
      <Tools />

      <Section>
        <SectionHeading title={t("home.blog.title")} description={t("articles.desc")} to='/articles' linkLabel={t("home.blog.all")} />
        <div className='grid gap-6 md:grid-cols-3'>
          {articles.slice(0, 3).map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </Section>

      <LetsTalk />
    </>
  );
}
