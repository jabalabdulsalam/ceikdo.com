import { useEffect, useRef, useState } from "react";
import { FiBriefcase, FiEdit3, FiHome, FiLayers, FiMessageSquare, FiUser } from "react-icons/fi";
import { Outlet, useLocation } from "react-router-dom";
import { Button, Container, LocaleLink, LocaleNavLink, textLink } from "./ui.jsx";
import { useT } from "../i18n/messages.js";
import LanguageSwitch from "./LanguageSwitch.jsx";
import { profile } from "../data/profile.js";
import SocialLinks from "./SocialLinks.jsx";

const nav = [
  { to: "/", key: "nav.home", icon: FiHome, end: true },
  { to: "/about", key: "nav.about", icon: FiUser },
  { to: "/projects", key: "nav.projects", icon: FiBriefcase },
  { to: "/service", key: "nav.service", icon: FiLayers },
  { to: "/articles", key: "nav.articles", icon: FiEdit3 },
  { to: "/contact", key: "nav.contact", icon: FiMessageSquare },
];

const linkClass = ({ isActive }) =>
  `group inline-flex items-center gap-2 rounded-lg px-3 py-2 font-semibold transition ${
    isActive ? "bg-paper text-ink" : "text-muted hover:bg-paper hover:text-ink"
  }`;

function NavItem({ item, onClick }) {
  const t = useT();
  const Icon = item.icon;
  return (
    <LocaleNavLink to={item.to} end={item.end} className={linkClass} onClick={onClick}>
      <Icon aria-hidden='true' className='size-5 text-muted transition-colors group-hover:text-ink group-aria-[current=page]:text-ink' />
      {t(item.key)}
    </LocaleNavLink>
  );
}

function Header() {
  const t = useT();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handlePointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <header ref={menuRef} className='sticky top-0 z-50 pt-4 lg:pt-6'>
      <Container>
      <div className='card flex items-center justify-between gap-4 p-3'>
        {/* Logo / Nama */}
        <LocaleLink to='/' className='flex min-w-0 items-center gap-2.5 px-3 text-xl font-semibold text-ink'>
          <span className='grid size-8 shrink-0 place-items-center rounded-lg bg-brand text-sm text-white'>
            {profile.name[0]}
          </span>
          <span className='truncate'>
            Jabal<span className='text-brand'>.</span>
          </span>
        </LocaleLink>

        {/* Navigasi Desktop */}
        <nav className='hidden flex-1 flex-wrap items-center justify-center lg:flex'>
          {nav.map((n) => (
            <NavItem key={n.to} item={n} />
          ))}
        </nav>

        {/* Tombol Desktop dan Burger Menu Mobile */}
        <div className='flex shrink-0 items-center gap-3'>
          <LanguageSwitch className='hidden lg:flex' />
          {/* Contact Me: WhatsApp di Desktop */}
          <Button
            href={profile.whatsapp}
            target='_blank'
            rel='noopener noreferrer'
            variant='dark'
            className='max-lg:hidden'
          >
            {t("nav.contactMe")}
          </Button>

          {/* Burger Menu Mobile */}
          <button
            type='button'
            aria-label={open ? t("layout.closeMenu") : t("layout.openMenu")}
            aria-expanded={open}
            aria-controls='mobile-navigation'
            onClick={() => setOpen((previous) => !previous)}
            className='grid size-11 place-items-center rounded-lg border border-line transition hover:bg-paper lg:hidden'
          >
            {open ? (
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
                aria-hidden='true'
              >
                <path d='M18 6 6 18' />
                <path d='m6 6 12 12' />
              </svg>
            ) : (
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
                aria-hidden='true'
              >
                <path d='M4 6h16' />
                <path d='M4 12h16' />
                <path d='M4 18h16' />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Dropdown Menu Mobile */}
      {open && (
        <nav
          id='mobile-navigation'
          aria-label={t("layout.mobileNav")}
          className='card mt-2 lg:hidden'
        >
          <div className='flex flex-col items-start gap-1 p-4'>
            <LanguageSwitch className='mb-2' />
            {nav.map((n) => (
              <NavItem key={n.to} item={n} onClick={() => setOpen(false)} />
            ))}

            {/* Contact Me: WhatsApp di Mobile */}
            <Button
              href={profile.whatsapp}
              target='_blank'
              rel='noopener noreferrer'
              variant='dark'
              className='mt-2'
              onClick={() => setOpen(false)}
            >
              {t("nav.contactMe")}
            </Button>
          </div>
        </nav>
      )}
      </Container>
    </header>
  );
}

function Footer() {
  const t = useT();
  return (
    <Container as='footer' className='pb-4 lg:pb-6'>
      <div className='card grid gap-10 p-6 md:grid-cols-[2fr_1fr_1fr] lg:p-10'>
        <div>
          <LocaleLink to='/' className='text-2xl font-semibold text-ink'>
            {profile.name}
          </LocaleLink>
          <p className='mt-3 text-sm'>{t("contact.replyNote")}</p>
          <a href={`mailto:${profile.email}`} className={`mt-4 ${textLink}`}>
            {profile.email}
          </a>
        </div>
        <nav aria-label={t("footer.pages")}>
          <p className='font-medium text-ink'>{t("footer.pages")}</p>
          <ul className='mt-2 text-sm'>
            {nav.map((n) => (
              <li key={n.to}>
                <LocaleLink to={n.to} className='inline-block py-2 transition hover:text-brand'>
                  {t(n.key)}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className='font-medium text-ink'>{t("footer.social")}</p>
          <SocialLinks className='mt-4' />
        </div>
      </div>
      <div className='flex flex-wrap justify-between gap-4 px-2 pt-4 text-sm'>
        <p>
          © {new Date().getFullYear()} {profile.name}. {t("footer.built")}
        </p>
        <a href='#main-content' className='inline-block py-3 transition hover:text-brand'>
          {t("footer.top")} ↑
        </a>
      </div>
    </Container>
  );
}

export default function Layout() {
  const t = useT();
  const { pathname } = useLocation();

  return (
    <div className='flex min-h-svh flex-col'>
      <Header key={pathname} />

      <a
        href='#main-content'
        className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white'
      >
        {t("layout.skip")}
      </a>

      <main id='main-content' className='flex-1'>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
