import { useState } from "react";
import { Container, Eyebrow, LocaleLink, SectionHeading, textLink, tile } from "../components/ui.jsx";
import { ProfileCard } from "../components/Bento.jsx";
import { TechIcon } from "../components/icons.jsx";
import Marquee from "../components/Marquee.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import Experience from "../components/Experience.jsx";
import { stack } from "../data/portfolio.js";
import { useContent } from "../content.jsx";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

const allTools = stack.flatMap((g) => g.items);

function Tools() {
  const t = useT();
  const lang = useLang();
  const [group, setGroup] = useState(null);
  const filters = [{ key: null, label: t("home.tools.all"), count: allTools.length }].concat(
    stack.map((g) => ({ key: pick(g.group, "en"), label: pick(g.group, lang), count: g.items.length })),
  );
  const tools = group ? stack.find((g) => pick(g.group, "en") === group).items : allTools;

  return (
    <section className='card p-6'>
      <h2 className='text-2xl font-semibold'>{t("stack.title")}</h2>
      <div className='mt-4 flex flex-wrap gap-2'>
        {filters.map((f) => (
          <button
            key={f.label}
            type='button'
            aria-pressed={group === f.key}
            onClick={() => setGroup(f.key)}
            className={`rounded-lg px-3 py-1.5 text-sm transition ${
              group === f.key ? "bg-brand text-white" : "bg-paper text-muted hover:text-ink"
            }`}
          >
            {f.label} <span className='opacity-60'>{f.count}</span>
          </button>
        ))}
      </div>
      <ul data-testid='tools' className='mt-4 grid max-h-64 grid-cols-3 gap-3 overflow-y-auto'>
        {tools.map((name) => (
          <li key={name} className='text-center'>
            <span className={`grid place-items-center py-4 text-ink ${tile}`}>
              <TechIcon name={name} className='size-7' />
            </span>
            <span className='mt-1.5 block text-sm font-medium text-ink'>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  const t = useT();
  const lang = useLang();
  const { services } = useContent();
  return (
    <section className='card p-6 lg:col-span-2'>
      <SectionHeading title={t("home.services.title")} description={t("home.services.desc")} to='/service' linkLabel={t("home.services.all")} />
      <ol className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
        {services.map((s, i) => (
          <li key={s.id} className={`p-2 md:p-3 ${tile}`}>
            <span className='grid place-content-center rounded-lg bg-card py-6 text-4xl font-semibold text-brand'>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className='mt-3 px-2 font-semibold'>{pick(s.title, lang)}</h3>
            <p className='mt-1 px-2 pb-2 text-sm text-muted'>{pick(s.description, lang)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function LetsTalk() {
  const t = useT();
  return (
    <section className='card flex flex-col p-6'>
      <Marquee items={allTools} />
      <h2 className='mt-6 text-[40px] font-semibold leading-snug'>
        {t("cta.work.lead")} <span className='text-brand'>{t("cta.work.tail")}</span>
      </h2>
      <p className='mt-3 text-muted'>{t("contact.replyNote")}</p>
      <LocaleLink to='/contact' className={`mt-auto w-fit pt-6 ${textLink}`}>
        {t("nav.contactMe")} →
      </LocaleLink>
    </section>
  );
}

function Reminder() {
  const t = useT();
  return (
    <figure className='card flex flex-col justify-center p-6 text-center lg:p-10'>
      <Eyebrow>{t("home.reminder.eyebrow")}</Eyebrow>
      <blockquote>
        <p lang='ar' dir='rtl' className='mt-6 text-3xl leading-loose text-ink'>
          فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا
        </p>
        <p className='mt-4 leading-relaxed text-muted'>“{t("home.reminder.text")}”</p>
      </blockquote>
      <figcaption className='mt-4 text-sm font-medium text-brand'>{t("home.reminder.source")}</figcaption>
    </figure>
  );
}

export default function Home() {
  const t = useT();
  const { projects, articles } = useContent();

  return (
    <Container className='grid grid-cols-1 gap-4 py-4 lg:grid-cols-3 lg:gap-6 lg:py-6'>
      <ProfileCard as='h1' />

      <div className='grid min-w-0 content-start gap-4 lg:gap-6'>
        <section className='card max-h-[340px] overflow-y-auto p-6'>
          <Experience />
        </section>
        <Tools />
      </div>

      <section className='card flex min-w-0 flex-col p-6'>
        <SectionHeading title={t("home.work.title")} to='/projects' linkLabel={t("home.work.all")} />
        <div className='-mr-2 grid max-h-[760px] flex-1 gap-8 overflow-y-auto pr-2'>
          {projects.slice(0, 6).map((p) => (
            <ProjectCard key={p.slug} project={p} as='h3' />
          ))}
        </div>
      </section>

      <Services />
      <LetsTalk />

      <section className='card p-6 lg:col-span-2'>
        <SectionHeading title={t("home.blog.title")} description={t("articles.desc")} to='/articles' linkLabel={t("home.blog.all")} />
        <div className='grid gap-4 md:grid-cols-3'>
          {articles.slice(0, 3).map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>
      <Reminder />
    </Container>
  );
}
