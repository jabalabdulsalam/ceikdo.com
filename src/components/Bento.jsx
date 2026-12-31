import { FiMapPin } from "react-icons/fi";
import { Button, Container } from "./ui.jsx";
import SocialLinks from "./SocialLinks.jsx";
import { profile } from "../data/profile.js";
import { pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export function ProfileCard({ as: Heading = "h2", fill = false, className = "" }) {
  const t = useT();
  const lang = useLang();
  return (
    <div className={`card flex flex-col p-6 ${className}`}>
      <img
        src={profile.photo}
        alt={t("hero.photoAlt")}
        width='640'
        height='640'
        fetchPriority='high'
        className={`aspect-[6/4] w-full rounded-lg bg-paper object-cover object-top ${fill ? "lg:aspect-auto lg:min-h-64 lg:flex-1" : ""}`}
      />
      <p className='mt-6 flex items-center gap-2 text-sm text-muted'>
        <span aria-hidden='true' className='size-2 rounded-full bg-emerald-500' />
        {pick(profile.status, lang)}
      </p>
      <Heading className='mt-2 text-3xl font-extrabold tracking-tight'>{t("home.hero.greeting")}</Heading>
      <p className='mt-1 text-muted'>{profile.role}</p>
      <p className='mt-4 text-ink'>{t("hero.headline")}</p>
      <p className='mt-3 flex items-center gap-2 text-sm text-muted'>
        <FiMapPin aria-hidden='true' /> {profile.location}, Indonesia
      </p>
      <div className='mt-6 flex flex-wrap gap-2'>
        <Button to='/projects'>{t("home.hero.work")}</Button>
        <Button to='/contact' variant='ghost'>
          {t("nav.contactMe")}
        </Button>
      </div>
      <SocialLinks className='mt-8' />
    </div>
  );
}

export function Page({ title, description, children }) {
  return (
    <Container className='grid grid-cols-1 items-start gap-4 py-4 lg:grid-cols-3 lg:gap-6 lg:py-6'>
      <ProfileCard className='max-lg:hidden lg:sticky lg:top-28' />
      <div className='card min-w-0 p-6 lg:col-span-2 lg:p-10'>
        <h1 className='text-3xl leading-tight lg:text-[40px]'>{title}</h1>
        {description && <p className='mt-4 text-lg text-muted'>{description}</p>}
        <div className='mt-10'>{children}</div>
      </div>
    </Container>
  );
}
