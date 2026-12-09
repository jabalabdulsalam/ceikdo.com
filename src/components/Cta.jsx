import { Button, Eyebrow, Section } from "./ui.jsx";
import { cta } from "../data/cta.js";
import { profile } from "../data/profile.js";

export default function Cta() {
  return (
    <Section>
      <div className="rounded-[32px] bg-ink-deep px-6 py-14 sm:rounded-panel sm:px-14">
        <Eyebrow>{profile.status}</Eyebrow>
        <h2 className="mt-3 max-w-xl text-3xl font-medium tracking-tight sm:text-[40px] sm:leading-[1.2]">{cta.title}</h2>
        <p className="mt-4 max-w-xl text-white/70">{cta.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`mailto:${profile.email}`} className="max-w-full break-all">{profile.email}</Button>
          <Button href={profile.whatsapp} variant="ghost">WhatsApp</Button>
        </div>
      </div>
    </Section>
  );
}
