import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Button, Container, LocaleLink, LocaleNavLink } from "./ui.jsx";
import { useT } from "../i18n/messages.js";
import LanguageSwitch from "./LanguageSwitch.jsx";
import { profile } from "../data/profile.js";
import SocialLinks from "./SocialLinks.jsx";

const nav = [
  { to: "/about", key: "nav.about" },
  { to: "/projects", key: "nav.projects" },
  { to: "/service", key: "nav.service" },
  { to: "/articles", key: "nav.articles" },
  { to: "/contact", key: "nav.contact" },
];

const linkClass = ({ isActive }) =>
  `py-1 text-[15px] transition ${isActive ? "text-ink" : "text-muted hover:text-ink"}`;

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
    <header ref={menuRef} className='sticky top-0 z-50 bg-paper/80 backdrop-blur-md'>
      <Container className='flex h-20 items-center justify-between gap-4'>
        {/* Logo / Nama */}
        <LocaleLink to='/' className='flex min-w-0 items-center gap-2.5 text-lg font-semibold text-ink'>
          <span className='grid size-8 shrink-0 place-items-center rounded-2xl border border-line bg-brand text-sm text-white'>
            {profile.name[0]}
          </span>
          <span className='truncate'>{profile.name}</span>
        </LocaleLink>

        {/* Navigasi Desktop */}
        <nav className='hidden items-center gap-8 md:flex'>
          {nav.map((n) => (
            <LocaleNavLink key={n.to} to={n.to} className={linkClass}>
              {t(n.key)}
            </LocaleNavLink>
          ))}
        </nav>

        {/* Tombol Desktop dan Burger Menu Mobile */}
        <div className='flex shrink-0 items-center gap-3'>
          <LanguageSwitch className='hidden md:flex' />
          {/* Contact Me: WhatsApp di Desktop */}
          <Button
            href={profile.whatsapp}
            target='_blank'
            rel='noopener noreferrer'
            className='px-4! py-1.5! text-xs! shadow-none! hover:translate-0! max-md:hidden!'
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
            className='rounded-2xl border border-line px-3 py-2 transition hover:bg-brand-soft md:hidden'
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
      </Container>

      {/* Dropdown Menu Mobile */}
      {open && (
        <nav
          id='mobile-navigation'
          aria-label={t("layout.mobileNav")}
          className='border-t border-line bg-paper md:hidden'
        >
          <Container className='flex flex-col items-start gap-3 py-4'>
            <LanguageSwitch />
            {nav
              .filter((n) => n.to !== "/contact")
              .map((n) => (
                <LocaleNavLink key={n.to} to={n.to} className={linkClass} onClick={() => setOpen(false)}>
                  {t(n.key)}
                </LocaleNavLink>
              ))}

            {/* Contact Me: WhatsApp di Mobile */}
            <Button
              href={profile.whatsapp}
              target='_blank'
              rel='noopener noreferrer'
              className='w-fit px-4! py-1.5! text-xs!'
              onClick={() => setOpen(false)}
            >
              {t("nav.contactMe")}
            </Button>
          </Container>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className='border-t border-line'>
      <Container className='flex flex-col items-center gap-6 py-14 text-center'>
        <LocaleLink to='/' className='text-2xl font-semibold text-ink'>
          {profile.name}
        </LocaleLink>
        <ul className='flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm uppercase'>
          {nav.map((n) => (
            <li key={n.to}>
              <LocaleLink to={n.to} className='transition hover:text-ink'>
                {t(n.key)}
              </LocaleLink>
            </li>
          ))}
        </ul>
        <SocialLinks />
        <p className='text-sm'>
          © {new Date().getFullYear()} {profile.name}. {t("footer.built")}
        </p>
      </Container>
    </footer>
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
        className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-2xl focus:border focus:border-line focus:bg-brand focus:px-4 focus:py-2 focus:text-white'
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
