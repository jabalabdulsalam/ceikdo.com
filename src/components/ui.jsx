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

export const rainbowBorder = (index) => borderColor[rainbow[index % rainbow.length]];

export const pressable =
  "shadow-hard transition hover:-translate-x-1.5 hover:translate-y-1.5 hover:shadow-none motion-reduce:transition-none motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-hard";

export const Container = ({ className = "", ...props }) => (
  <div
    className={`mx-auto w-full px-5 sm:px-8 ${className.includes("max-w-") ? "" : "max-w-[1200px]"} ${className}`}
    {...props}
  />
);

export const Tag = ({ accent, children }) => (
  <span
    className={`rounded-xs border-2 bg-white px-2 py-0.5 text-xs text-ink ${borderColor[accent] ?? "border-ink"}`}
  >
    {children}
  </span>
);

export const Eyebrow = ({ className = "", children }) => (
  <p className={`text-xs uppercase tracking-[0.08em] text-muted ${className}`}>{children}</p>
);

const buttonLooks = {
  solid: "bg-brand text-white",
  ghost: "bg-white text-ink hover:bg-brand-soft",
};

export function Button({ to, href, variant = "solid", className = "", children, ...rest }) {
  const cls = `inline-flex items-center justify-center rounded-xs border-2 border-ink px-6 py-2.5 text-sm font-medium uppercase ${pressable} ${buttonLooks[variant]} ${className}`;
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
        <h2 className='text-2xl font-normal uppercase sm:text-[32px] sm:leading-[1.2]'>{title}</h2>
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

export const Section = ({ tone = "paper", children, className = "" }) => (
  <section
    className={`border-t-2 border-ink py-20 ${tone === "white" ? "bg-white" : "bg-paper"} ${className}`}
  >
    <Container>{children}</Container>
  </section>
);

export const PageHeader = ({ title, description, eyebrow }) => (
  <Container className='py-16 sm:py-20'>
    {eyebrow && <Eyebrow className='mb-4'>{eyebrow}</Eyebrow>}
    <h1 className='text-4xl font-light uppercase leading-none sm:text-[56px]'>{title}</h1>
    {description && <p className='mt-5 max-w-2xl text-muted'>{description}</p>}
  </Container>
);
