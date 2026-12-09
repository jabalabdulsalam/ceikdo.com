import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Button, Container } from "./ui.jsx";
import { profile } from "../data/profile.js";
import SocialLinks from "./SocialLinks.jsx";

const nav = [
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/service", label: "Service" },
  { to: "/articles", label: "Articles" },
  { to: "/contact", label: "Contact" },
];

const linkClass = ({ isActive }) =>
  `text-[15px] transition hover:text-pulse ${isActive ? "text-pulse" : "text-white/70"}`;

function Header() {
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
    <header ref={menuRef} className='sticky top-0 z-50 bg-ink'>
      <Container className='flex h-16 items-center justify-between gap-4'>
        {/* Logo / Nama */}
        <Link to='/' className='flex min-w-0 items-center gap-2.5 font-medium'>
          <span className='grid size-8 shrink-0 place-items-center rounded-[10px] bg-pulse text-sm text-ink'>
            {profile.name[0]}
          </span>
          <span className='truncate'>{profile.name}</span>
        </Link>

        {/* Navigasi Desktop */}
        <nav className='hidden items-center gap-8 md:flex'>
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkClass}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        {/* Tombol Desktop dan Burger Menu Mobile */}
        <div className='flex shrink-0 items-center gap-3'>
          {/* Contact Me: WhatsApp di Desktop */}
          <Button
            href={profile.whatsapp}
            target='_blank'
            rel='noopener noreferrer'
            className='hidden px-5! py-2! text-[15px]! md:inline-flex'
          >
            Contact Me
          </Button>

          {/* Burger Menu Mobile */}
          <button
            type='button'
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls='mobile-navigation'
            onClick={() => setOpen((previous) => !previous)}
            className='rounded-full border border-white/20 px-3 py-2 text-white transition hover:bg-white/10 md:hidden'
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
          aria-label='Mobile navigation'
          className='border-t border-white/10 bg-ink md:hidden'
        >
          <Container className='flex flex-col gap-4 py-4'>
            {nav
              .filter((n) => n.to !== "/contact")
              .map((n) => (
                <NavLink key={n.to} to={n.to} className={linkClass} onClick={() => setOpen(false)}>
                  {n.label}
                </NavLink>
              ))}

            {/* Contact Me: WhatsApp di Mobile */}
            <Button
              href={profile.whatsapp}
              target='_blank'
              rel='noopener noreferrer'
              className='w-fit px-5! py-2! text-[15px]!'
              onClick={() => setOpen(false)}
            >
              Contact Me
            </Button>
          </Container>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className='bg-ink-deep'>
      <Container className='grid gap-10 py-14 md:grid-cols-3'>
        {/* Informasi Profil */}
        <div>
          <p className='font-medium'>{profile.name}</p>
          <p className='mt-2 text-sm text-white/70'>
            {profile.role}, based in {profile.location}.
          </p>
        </div>

        {/* Informasi Kontak */}
        <div>
          <p className='text-sm font-medium'>Contact</p>
          <ul className='mt-3 space-y-2 text-sm text-white/70'>
            <li>
              <a href={`mailto:${profile.email}`} className='hover:text-pulse'>
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={profile.whatsapp}
                target='_blank'
                rel='noopener noreferrer'
                className='hover:text-pulse'
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <p className='text-sm font-medium'>Links</p>
          <SocialLinks className='mt-3' />
        </div>
      </Container>

      {/* Copyright */}
      <Container className='border-t border-white/10 py-5 text-xs text-white/60'>
        © {new Date().getFullYear()} {profile.name}. Built with React Router and Tailwind CSS.
      </Container>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className='flex min-h-svh flex-col'>
      <Header key={pathname} />

      <a
        href='#main-content'
        className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-pulse focus:px-4 focus:py-2 focus:text-ink'
      >
        Skip to content
      </a>

      <main id='main-content' className='flex-1'>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
