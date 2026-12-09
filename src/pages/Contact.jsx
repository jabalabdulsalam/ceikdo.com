import { Button, Container, Eyebrow, Section, SectionHeading, pressable } from "../components/ui.jsx";
import { profile } from "../data/profile.js";
import { faqs, steps } from "../data/contact.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function Contact() {
  const lang = useLang();
  const t = useT();
  const whatsappUrl = profile.whatsapp;
  const emailUrl = `mailto:${profile.email}`;
  const cardLink = `block rounded-xs border-2 border-ink bg-paper p-6 ${pressable}`;

  return (
    <>
      {/* Hero */}
      <Container className='pb-20 pt-12 md:pt-20'>
        <section className='max-w-3xl'>
          <Eyebrow className='mb-4'>{t("contact.eyebrow")}</Eyebrow>

          <h1 className='text-4xl font-light uppercase leading-none md:text-[56px]'>
            {t("contact.title")}
          </h1>

          <p className='mt-6 max-w-2xl leading-relaxed text-muted'>
            {t("contact.intro")}
          </p>

          <div className='mt-8 flex flex-wrap gap-4'>
            <Button href={whatsappUrl} target='_blank' rel='noopener noreferrer'>
              WhatsApp
            </Button>
            <Button href={emailUrl} variant='ghost'>
              {t("contact.emailMe")}
            </Button>
          </div>

          <p className='mt-6 text-sm text-muted'>
            {t("contact.replyNote")}
          </p>
        </section>
      </Container>

      {/* Project Process */}
      <Section>
        <SectionHeading
          eyebrow={t("contact.process.eyebrow")}
          title={t("contact.process.title")}
          description={t("contact.process.desc")}
        />

        <div className='grid gap-8 md:grid-cols-3'>
          {steps.map((step) => (
            <article key={step.number} className='rounded-xs border-2 border-ink bg-white p-6 shadow-hard'>
              <span className='inline-grid size-10 place-items-center rounded-xs border-2 border-ink bg-brand text-sm font-semibold text-white'>
                {step.number}
              </span>
              <h3 className='mt-5 text-lg font-medium uppercase'>{pick(step.title, lang)}</h3>
              <p className='mt-3 text-sm leading-relaxed text-muted'>{pick(step.description, lang)}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Contact Details */}
      <Section tone='white'>
        <SectionHeading
          eyebrow={t("contact.details.eyebrow")}
          title={t("contact.details.title")}
          description={t("contact.details.desc")}
        />

        <div className='grid gap-8 md:grid-cols-3'>
          <a href={whatsappUrl} target='_blank' rel='noopener noreferrer' className={cardLink}>
            <span className='text-xs uppercase text-muted'>WhatsApp</span>
            <h3 className='mt-2 font-medium uppercase'>{t("contact.whatsapp.title")}</h3>
            <p className='mt-2 text-sm text-muted'>{t("contact.whatsapp.desc")}</p>
            <span className='mt-5 inline-block text-sm font-medium uppercase underline underline-offset-4'>
              {t("contact.whatsapp.cta")}
            </span>
          </a>

          <a href={emailUrl} className={cardLink}>
            <span className='text-xs uppercase text-muted'>{t("contact.email.label")}</span>
            <h3 className='mt-2 break-all font-medium'>{profile.email}</h3>
            <p className='mt-2 text-sm text-muted'>
              {t("contact.email.desc")}
            </p>
            <span className='mt-5 inline-block text-sm font-medium uppercase underline underline-offset-4'>
              {t("contact.email.cta")}
            </span>
          </a>

          <div className='rounded-xs border-2 border-ink bg-paper p-6'>
            <span className='text-xs uppercase text-muted'>{t("contact.location.label")}</span>
            <h3 className='mt-2 font-medium uppercase'>{profile.location}</h3>
            <p className='mt-2 text-sm text-muted'>
              {t("contact.location.desc")}
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeading
          eyebrow={t("contact.faq.eyebrow")}
          title={t("contact.faq.title")}
          description={t("contact.faq.desc")}
        />

        <div className='divide-y-2 divide-ink rounded-xs border-2 border-ink bg-white'>
          {faqs.map((faq) => (
            <details key={faq.question.en} className='group px-6 py-5'>
              <summary className='flex cursor-pointer list-none items-center justify-between gap-4 font-medium'>
                {pick(faq.question, lang)}
                <span className='grid size-7 shrink-0 place-items-center rounded-xs border-2 border-ink text-lg leading-none group-open:bg-brand group-open:text-white'>
                  <span className='transition group-open:rotate-45 motion-reduce:transition-none'>+</span>
                </span>
              </summary>
              <p className='mt-4 max-w-3xl text-sm leading-relaxed text-muted'>{pick(faq.answer, lang)}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* Closing CTA */}
      <Section>
        <div className='rounded-xs border-2 border-ink bg-canary p-8 shadow-hard md:p-12'>
          <p className='text-xs font-semibold uppercase'>{t("contact.cta.eyebrow")}</p>
          <h2 className='mt-4 max-w-2xl text-2xl font-normal uppercase md:text-[32px] md:leading-[1.2]'>
            {t("contact.cta.title")}
          </h2>
          <p className='mt-4 max-w-2xl leading-relaxed'>
            {t("contact.cta.text")}
          </p>
          <Button href={whatsappUrl} target='_blank' rel='noopener noreferrer' variant='ghost' className='mt-8'>
            {t("contact.cta.button")}
          </Button>
        </div>
      </Section>
    </>
  );
}
