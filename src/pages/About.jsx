import { Page } from "../components/Bento.jsx";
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
    <Page title={t("about.title")}>
      <div className='space-y-4 text-lg leading-relaxed text-muted'>
        {profile.about.map((p) => pick(p, lang)).map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div className='mt-12 grid gap-10 md:grid-cols-2'>
        <Experience />
        <Education />
      </div>
      <Stack />
    </Page>
  );
}
