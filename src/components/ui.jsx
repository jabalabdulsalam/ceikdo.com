import { Link } from "react-router-dom";

export const Container = ({ className = "", ...props }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`} {...props} />
);

const isLight = (tone) => tone === "light" || tone === "mint";

export const Tag = ({ tone = "dark", children }) => (
  <span
    className={`rounded-full px-3 py-1 text-xs ${
      isLight(tone) ? "border border-fog bg-white text-ink" : "bg-ink-deep text-white/80"
    }`}
  >
    {children}
  </span>
);

export const Eyebrow = ({ tone = "dark", className = "", children }) => (
  <p
    className={`text-xs uppercase tracking-[0.05em] ${isLight(tone) ? "text-ink" : "text-pulse"} ${className}`}
  >
    {children}
  </p>
);

const buttonLooks = {
  solid: "bg-pulse text-ink hover:brightness-110",
  ghost: "border-[1.5px] border-white text-white hover:bg-white/10",
  "ghost-dark": "border-[1.5px] border-ink text-ink hover:bg-ink/5",
};

export function Button({ to, href, variant = "solid", className = "", children, ...rest }) {
  const cls = `inline-flex items-center justify-center rounded-full px-7 py-3.5 text-base transition ${buttonLooks[variant]} ${className}`;
  if (!to && !href) {
    throw new Error("Button requires either a `to` or `href` prop.");
  }

  return to ? (
    <Link to={to} className={cls} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}

export function SectionHeading({ title, description, to, linkLabel = "View All", eyebrow, tone = "dark" }) {
  const light = isLight(tone);

  return (
    <div className='mb-10 flex items-end justify-between gap-6'>
      <div className='max-w-2xl'>
        {eyebrow && (
          <Eyebrow tone={tone} className='mb-3'>
            {eyebrow}
          </Eyebrow>
        )}
        <h2 className='text-3xl font-medium tracking-tight sm:text-[40px] sm:leading-[1.2]'>{title}</h2>
        {description && (
          <p className={`mt-3 ${light ? "text-graphite" : "text-white/70"}`}>{description}</p>
        )}
      </div>
      {to && (
        <Link
          to={to}
          className={`shrink-0 text-sm ${light ? "text-ink underline underline-offset-4" : "text-pulse hover:underline"}`}
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export const Section = ({ tone = "dark", children, className = "" }) =>
  tone === "mint" ? (
    <section className={`py-10 ${className}`}>
      <Container>
        <div className='rounded-[32px] bg-mint p-6 text-ink shadow-soft sm:rounded-panel sm:p-12'>
          {children}
        </div>
      </Container>
    </section>
  ) : (
    <section className={`py-20 ${className}`}>
      <Container>{children}</Container>
    </section>
  );

export const PageHeader = ({ title, description, eyebrow }) => (
  <Container className='py-16 sm:py-20'>
    {eyebrow && <Eyebrow className='mb-4'>{eyebrow}</Eyebrow>}
    <h1 className='text-4xl font-medium tracking-tight sm:text-[64px] sm:leading-[1.1]'>{title}</h1>
    {description && <p className='mt-5 max-w-2xl text-lg text-white/70'>{description}</p>}
  </Container>
);
