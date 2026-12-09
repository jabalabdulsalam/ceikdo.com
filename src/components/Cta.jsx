import { Button, Section } from "./ui.jsx";
import { cta } from "../data/cta.js";
import { profile } from "../data/profile.js";
import { pick, useLang } from "../i18n/lang.js";

export default function Cta() {
  const lang = useLang();
  return (
    <Section>
      <div className="rounded-xs border-2 border-ink bg-canary p-8 shadow-hard sm:p-12">
        <p className="text-xs font-semibold uppercase">{pick(profile.status, lang)}</p>
        <h2 className="mt-3 max-w-2xl text-2xl font-normal uppercase sm:text-[32px] sm:leading-[1.2]">{pick(cta.title, lang)}</h2>
        <p className="mt-4 max-w-xl">{pick(cta.text, lang)}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href={profile.whatsapp}>WhatsApp</Button>
          <Button href={`mailto:${profile.email}`} variant="ghost" className="max-w-full break-all text-xs! normal-case! sm:text-sm!">{profile.email}</Button>
        </div>
      </div>
    </Section>
  );
}
