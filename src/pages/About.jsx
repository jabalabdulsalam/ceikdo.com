import { Container, Eyebrow, StarHeading } from "../components/ui.jsx";
import { ClosingCards, ProjectsCard } from "../components/Bento.jsx";
import Stack from "../components/Stack.jsx";
import Experience from "../components/Experience.jsx";
import Education from "../components/Education.jsx";
import { profile } from "../data/profile.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function About() {
  const t = useT();
  const lang = useLang();
  return (
    <>
      <Container className='grid gap-6 py-10 md:py-16 lg:grid-cols-[1fr_2fr]'>
        <div className='card p-6'>
          <img
            src={profile.photo}
            alt={t("hero.photoAlt")}
            width='640'
            height='640'
            className='aspect-square w-full rounded-[24px] bg-card object-cover object-top'
          />
        </div>
        <div className='flex flex-col gap-6'>
          <StarHeading>{t("about.title")}</StarHeading>
          <div className='card flex-1 p-8 sm:p-10'>
            <h2 className='text-3xl font-medium'>{profile.name}</h2>
            <Eyebrow className='mt-2'>
              {profile.role} · {profile.location}
            </Eyebrow>
            <div className='mt-6 space-y-4 leading-relaxed'>
              {profile.about.map((p) => pick(p, lang)).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
      <Container className='grid gap-6 md:grid-cols-2'>
        <Experience />
        <Education />
      </Container>
      <Stack />
      <ClosingCards last={<ProjectsCard />} />
    </>
  );
}
