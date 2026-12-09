import { useParams } from "react-router-dom";
import { Container, LocaleLink, Tag } from "../components/ui.jsx";
import NotFound from "./NotFound.jsx";
import { articles } from "../data/portfolio.js";
import { formatDate, pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

export default function ArticleDetail() {
  const lang = useLang();
  const { slug } = useParams();
  const t = useT();
  const article = articles.find((a) => a.slug === slug);

  if (!article) return <NotFound />;

  return (
    <Container className='max-w-3xl py-16'>
      {/* Back to Articles */}
      <LocaleLink to='/articles' className='text-sm font-medium uppercase underline underline-offset-4'>
        {t("articles.back")}
      </LocaleLink>

      {/* Article Metadata */}
      <div className='mt-8 flex flex-wrap items-center gap-3 text-xs uppercase text-muted'>
        <Tag accent='teal'>{pick(article.category, lang)}</Tag>
        <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
        <span>·</span>
        <span>{pick(article.readTime, lang)}</span>
      </div>

      {/* Article Title */}
      <h1 className='mt-4 text-3xl font-light uppercase leading-tight sm:text-[40px]'>{pick(article.title, lang)}</h1>

      {/* Article Excerpt */}
      <p className='mt-5 leading-relaxed text-muted'>{pick(article.excerpt, lang)}</p>

      {/* Article Content */}
      <div className='mt-10 rounded-xs border-2 border-ink bg-white p-6 shadow-hard sm:p-10'>
        <article
          className='font-sans text-base leading-[1.7] tracking-normal sm:text-lg'
          itemScope
          itemType='https://schema.org/Article'
        >
          <meta itemProp='headline' content={pick(article.title, lang)} />
          <meta itemProp='description' content={pick(article.excerpt, lang)} />
          {article.content.map((section, index) => (
            <section key={index} className='mb-8 last:mb-0'>
              <h2 className='mb-3 font-mono text-lg font-medium uppercase tracking-[0.02em]'>
                {pick(section.heading, lang)}
              </h2>
              <p>{pick(section.body, lang)}</p>
            </section>
          ))}
        </article>
      </div>

      {/* Back to Articles */}
      <div className='mt-12 border-t-2 border-ink pt-6'>
        <LocaleLink to='/articles' className='text-sm font-medium uppercase underline underline-offset-4'>
          {t("articles.more")}
        </LocaleLink>
      </div>
    </Container>
  );
}
