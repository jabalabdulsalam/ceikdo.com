import { Link, NavLink } from "react-router-dom";
import { localePath, useLang } from "../i18n/lang.js";

export function LocaleLink({ to, ...props }) {
  return <Link to={localePath(to, useLang())} {...props} />;
}

export function LocaleNavLink({ to, ...props }) {
  return <NavLink to={localePath(to, useLang())} {...props} />;
}

export const rainbow = ["coral", "peach", "teal", "lilac", "lime", "periwinkle", "steel", "marigold"];

const borderColor = {
  coral: "border-coral",
  peach: "border-peach",
  teal: "border-teal",
  lilac: "border-lilac",
  lime: "border-lime",
  periwinkle: "border-periwinkle",
  steel: "border-steel",
  marigold: "border-marigold",
};

export const pressable =
  "transition hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export const Container = ({ className = "", ...props }) => (
  <div
    className={`mx-auto w-full px-5 sm:px-8 ${className.includes("max-w-") ? "" : "max-w-[1200px]"} ${className}`}
    {...props}
  />
);

export const Tag = ({ accent, children }) => (
  <span
    className={`rounded-2xl border bg-card px-2 py-0.5 text-xs text-ink ${borderColor[accent] ?? "border-line"}`}
  >
    {children}
  </span>
);

export const Eyebrow = ({ className = "", children }) => (
  <p className={`text-xs uppercase tracking-[0.08em] text-muted ${className}`}>{children}</p>
);

const buttonLooks = {
  solid: "bg-brand text-white",
  ghost: "bg-card text-ink hover:bg-brand-soft",
};

export const buttonClass = (variant = "solid", className = "") =>
  `inline-flex items-center justify-center rounded-2xl border border-line px-6 py-2.5 text-sm font-medium ${pressable} ${buttonLooks[variant]} ${className}`;

export function Button({ to, href, variant = "solid", className = "", children, ...rest }) {
  const cls = buttonClass(variant, className);
  if (!to && !href) {
    throw new Error("Button requires either a `to` or `href` prop.");
  }

  return to ? (
    <LocaleLink to={to} className={cls} {...rest}>
      {children}
    </LocaleLink>
  ) : (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}

export function SectionHeading({ title, description, to, linkLabel = "View All", eyebrow }) {
  return (
    <div className='mb-10 flex flex-wrap items-end justify-between gap-6'>
      <div className='max-w-2xl'>
        {eyebrow && <Eyebrow className='mb-3'>{eyebrow}</Eyebrow>}
        <h2 className='text-2xl font-medium sm:text-[32px] sm:leading-[1.2]'>{title}</h2>
        {description && <p className='mt-3 text-muted'>{description}</p>}
      </div>
      {to && (
        <LocaleLink to={to} className='shrink-0 text-sm font-medium uppercase underline underline-offset-4'>
          {linkLabel} →
        </LocaleLink>
      )}
    </div>
  );
}

export const Section = ({ children, className = "" }) => (
  <section className={`py-12 sm:py-16 ${className}`}>
    <Container>{children}</Container>
  </section>
);

export const StarHeading = ({ as: Heading = "h1", className = "", children }) => (
  <Heading className={`flex items-center justify-center gap-4 text-center text-4xl font-medium leading-tight sm:text-5xl ${className}`}>
    <span aria-hidden="true" className="text-xl text-muted">✦</span>
    {children}
    <span aria-hidden="true" className="text-xl text-muted">✦</span>
  </Heading>
);

export const PageHeader = ({ title, description }) => (
  <Container className="py-14 text-center sm:py-20">
    <StarHeading>{title}</StarHeading>
    {description && <p className="mx-auto mt-5 max-w-2xl leading-relaxed">{description}</p>}
  </Container>
);
