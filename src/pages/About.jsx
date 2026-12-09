import { Container, PageHeader } from "../components/ui.jsx";
import Stack from "../components/Stack.jsx";
import Experience from "../components/Experience.jsx";
import Cta from "../components/Cta.jsx";
import { profile } from "../data/profile.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function About() {
  const t = useT();
  const lang = useLang();
  return (
    <>
      <PageHeader eyebrow={t("about.eyebrow")} title={profile.name} description={profile.role} />
      <Container className='grid gap-10 pb-20 md:grid-cols-3'>
        <div className='space-y-5 leading-relaxed md:col-span-2'>
          {profile.about.map((p) => pick(p, lang)).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className='text-sm uppercase text-muted'>Based in {profile.location}.</p>
        </div>
      </Container>
      <Stack />
      <Experience />
      <Cta />
    </>
  );
}
