import { Button, Container, Eyebrow, Section, SectionHeading, pressable } from "../components/ui.jsx";
import { profile } from "../data/profile.js";
import { faqs, steps } from "../data/contact.js";
import { pick, useLang } from "../i18n/lang.js";

export default function Contact() {
  const lang = useLang();
  const whatsappUrl = profile.whatsapp;
  const emailUrl = `mailto:${profile.email}`;
  const cardLink = `block rounded-xs border-2 border-ink bg-paper p-6 ${pressable}`;

  return (
    <>
      {/* Hero */}
      <Container className='pb-20 pt-12 md:pt-20'>
        <section className='max-w-3xl'>
          <Eyebrow className='mb-4'>Get in touch</Eyebrow>

          <h1 className='text-4xl font-light uppercase leading-none md:text-[56px]'>
            Let’s build something together
          </h1>

          <p className='mt-6 max-w-2xl leading-relaxed text-muted'>
            Tell me about the website, application, or information system you want to build. Whether
            you have a new idea, need help improving an existing project, or want to discuss a
            collaboration, I’d be happy to hear from you.
          </p>

          <div className='mt-8 flex flex-wrap gap-4'>
            <Button href={whatsappUrl} target='_blank' rel='noopener noreferrer'>
              WhatsApp
            </Button>
            <Button href={emailUrl} variant='ghost'>
              Email Me
            </Button>
          </div>

          <p className='mt-6 text-sm text-muted'>
            Usually replies within one business day · Available for freelance projects, consulting,
            and collaboration.
          </p>
        </section>
      </Container>

      {/* Project Process */}
      <Section>
        <SectionHeading
          eyebrow='The process'
          title='How to get started'
          description='A straightforward process to turn your idea into a working solution.'
        />

        <div className='grid gap-8 md:grid-cols-3'>
          {steps.map((step) => (
            <article key={step.number} className='rounded-xs border-2 border-ink bg-white p-6 shadow-hard'>
              <span className='inline-grid size-10 place-items-center rounded-xs border-2 border-ink bg-sky text-sm font-semibold'>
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
          eyebrow='Contact details'
          title='Let’s start a conversation'
          description='Choose whichever contact method works best for you.'
        />

        <div className='grid gap-8 md:grid-cols-3'>
          <a href={whatsappUrl} target='_blank' rel='noopener noreferrer' className={cardLink}>
            <span className='text-xs uppercase text-muted'>WhatsApp</span>
            <h3 className='mt-2 font-medium uppercase'>Chat with me</h3>
            <p className='mt-2 text-sm text-muted'>For quick questions and project discussions.</p>
            <span className='mt-5 inline-block text-sm font-medium uppercase underline underline-offset-4'>
              Start a conversation ↗
            </span>
          </a>

          <a href={emailUrl} className={cardLink}>
            <span className='text-xs uppercase text-muted'>Email</span>
            <h3 className='mt-2 break-all font-medium'>{profile.email}</h3>
            <p className='mt-2 text-sm text-muted'>
              For project briefs, proposals, and formal inquiries.
            </p>
            <span className='mt-5 inline-block text-sm font-medium uppercase underline underline-offset-4'>
              Send an email ↗
            </span>
          </a>

          <div className='rounded-xs border-2 border-ink bg-paper p-6'>
            <span className='text-xs uppercase text-muted'>Location</span>
            <h3 className='mt-2 font-medium uppercase'>{profile.location}</h3>
            <p className='mt-2 text-sm text-muted'>
              Open to remote collaboration with clients worldwide.
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeading
          eyebrow='FAQ'
          title='Frequently asked questions'
          description='A few things you may want to know before starting a project.'
        />

        <div className='divide-y-2 divide-ink rounded-xs border-2 border-ink bg-white'>
          {faqs.map((faq) => (
            <details key={faq.question.en} className='group px-6 py-5'>
              <summary className='flex cursor-pointer list-none items-center justify-between gap-4 font-medium'>
                {pick(faq.question, lang)}
                <span className='grid size-7 shrink-0 place-items-center rounded-xs border-2 border-ink text-lg leading-none group-open:bg-sky'>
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
          <p className='text-xs font-semibold uppercase'>Have a project in mind?</p>
          <h2 className='mt-4 max-w-2xl text-2xl font-normal uppercase md:text-[32px] md:leading-[1.2]'>
            Let’s turn your idea into something useful.
          </h2>
          <p className='mt-4 max-w-2xl leading-relaxed'>
            Share your requirements, ask a question, or tell me what you are planning. We can start
            with a simple conversation.
          </p>
          <Button href={whatsappUrl} target='_blank' rel='noopener noreferrer' variant='ghost' className='mt-8'>
            Discuss Your Project
          </Button>
        </div>
      </Section>
    </>
  );
}
