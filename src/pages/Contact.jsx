import { Section, SectionHeading, buttonClass, tile } from "../components/ui.jsx";
import { Page } from "../components/Bento.jsx";
import { SocialIcon } from "../components/icons.jsx";
import { FaEnvelope, FaLocationDot, FaWhatsapp } from "react-icons/fa6";
import { profile } from "../data/profile.js";
import { faqs, steps } from "../data/contact.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

const field = "w-full rounded-lg border border-line bg-card px-5 py-4 text-ink placeholder:text-muted focus:border-brand";

export default function Contact() {
  const lang = useLang();
  const t = useT();
  const info = [
    { icon: FaEnvelope, label: t("contact.email.label"), value: profile.email, href: `mailto:${profile.email}` },
    { icon: FaWhatsapp, label: "WhatsApp", value: t("contact.whatsapp.title"), href: profile.whatsapp },
    { icon: FaLocationDot, label: t("contact.location.label"), value: profile.location },
  ];

  const send = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = `${t("contact.form.intro")} ${form.get("name").trim()}.\n\n${form.get("message").trim()}`;
    window.open(`${profile.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <Page title={t("contact.title")} description={t("contact.intro")}>
      <div className='grid gap-10 xl:grid-cols-[1fr_1.5fr]'>
        <div>
          <h2 className='text-2xl font-medium'>{t("contact.info")}</h2>
          <ul className='mt-6 space-y-6'>
            {info.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className='flex items-center gap-5'>
                <span className={`grid size-14 shrink-0 place-items-center text-xl text-muted ${tile}`}>
                  <Icon aria-hidden='true' />
                </span>
                <div className='min-w-0'>
                  <p className='text-sm text-muted'>{label}</p>
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                      className='break-all text-ink underline-offset-4 hover:underline'
                    >
                      {value}
                    </a>
                  ) : (
                    <p className='text-ink'>{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <h2 className='mt-10 text-2xl font-medium'>{t("contact.social")}</h2>
          <ul className='mt-6 flex flex-wrap gap-4'>
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={s.label}
                  title={s.label}
                  className={`grid size-12 place-items-center sm:size-14 text-ink transition hover:text-brand ${tile}`}
                >
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={`p-6 sm:p-10 ${tile}`}>
                    <h2 className='text-4xl font-medium leading-tight'>
            {t("cta.work.lead")} <span className='text-muted'>{t("cta.work.tail")}</span>
          </h2>
          <form onSubmit={send} className='mt-8 space-y-4'>
            <label className='block'>
              <span className='sr-only'>{t("contact.form.name")}</span>
              <input name='name' required autoComplete='name' placeholder={t("contact.form.name")} className={field} />
            </label>
            <label className='block'>
              <span className='sr-only'>{t("contact.form.message")}</span>
              <textarea name='message' required rows={5} placeholder={t("contact.form.message")} className={field} />
            </label>
            <button type='submit' className={buttonClass("solid", "w-full py-4")}>
              {t("contact.form.send")}
            </button>
            <p className='text-center text-sm'>{t("contact.replyNote")}</p>
          </form>
        </div>
      </div>

      {/* Project Process */}
      <Section>
        <SectionHeading
          eyebrow={t("contact.process.eyebrow")}
          title={t("contact.process.title")}
          description={t("contact.process.desc")}
        />

        <div className='grid gap-4 md:grid-cols-3'>
          {steps.map((step) => (
            <article key={step.number} className={`p-6 ${tile}`}>
              <span className='inline-grid size-10 place-items-center rounded-lg bg-card text-sm font-medium text-muted tabular-nums'>
                {step.number}
              </span>
              <h3 className='mt-5 text-lg font-medium'>{pick(step.title, lang)}</h3>
              <p className='mt-3 text-sm leading-relaxed text-muted'>{pick(step.description, lang)}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeading
          eyebrow={t("contact.faq.eyebrow")}
          title={t("contact.faq.title")}
          description={t("contact.faq.desc")}
        />

        <div className={`divide-y divide-line ${tile}`}>
          {faqs.map((faq) => (
            <details key={faq.question.en} className='group px-6 py-5'>
              <summary className='flex cursor-pointer list-none items-center justify-between gap-4 font-medium'>
                {pick(faq.question, lang)}
                <span className='grid size-7 shrink-0 place-items-center rounded-lg border border-line bg-card text-lg leading-none group-open:border-ink group-open:bg-ink group-open:text-white'>
                  <span className='transition group-open:rotate-45 motion-reduce:transition-none'>+</span>
                </span>
              </summary>
              <p className='mt-4 max-w-3xl text-sm leading-relaxed text-muted'>{pick(faq.answer, lang)}</p>
            </details>
          ))}
        </div>
      </Section>
    </Page>
  );
}
