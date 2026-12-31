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

export const Container = ({ as: El = "div", className = "", ...props }) => (
  <El
    className={`mx-auto w-full px-4 lg:px-6 ${className.includes("max-w-") ? "" : "max-w-[1320px]"} ${className}`}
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
  solid: "border-transparent bg-brand text-white hover:bg-blue-600",
  ghost: "border-line bg-card text-ink hover:bg-paper",
  dark: "border-transparent bg-ink text-white hover:bg-black",
};

export const buttonClass = (variant = "solid", className = "") =>
  `inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-3 font-medium transition ${buttonLooks[variant]} ${className}`;

export const textLink = "inline-flex items-center gap-2 border-b border-transparent text-brand transition hover:border-brand";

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

export function SectionHeading({ title, description, to, linkLabel = "View All", eyebrow, as: Heading = "h2" }) {
  return (
    <div className='mb-6 flex flex-wrap items-end justify-between gap-4'>
      <div className='max-w-2xl'>
        {eyebrow && <Eyebrow className='mb-2'>{eyebrow}</Eyebrow>}
        <Heading className='text-2xl font-semibold'>{title}</Heading>
        {description && <p className='mt-2 text-muted'>{description}</p>}
      </div>
      {to && (
        <LocaleLink to={to} className={`shrink-0 ${textLink}`}>
          {linkLabel} →
        </LocaleLink>
      )}
    </div>
  );
}

export const Section = ({ children, className = "" }) => <section className={`mt-12 ${className}`}>{children}</section>;

export const tile = "rounded-xl bg-paper";
