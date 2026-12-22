import { lazy, Suspense } from "react";
import { useParams } from "react-router-dom";
import { Container, LocaleLink, Tag } from "../components/ui.jsx";
import NotFound from "./NotFound.jsx";
import { readTime, useContent } from "../content.jsx";
import { formatDate, pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";

const Markdown = lazy(() => import("../components/Markdown.jsx"));

export default function ArticleDetail() {
  const lang = useLang();
  const { slug } = useParams();
  const t = useT();
  const { status, articles } = useContent();
  const article = articles.find((a) => a.slug === slug);

  if (status === "loading") return <Container className='max-w-3xl py-16' aria-busy='true' />;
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
        <span>{readTime(pick(article.body, lang), lang)}</span>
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
          <Suspense>
            <Markdown>{pick(article.body, lang)}</Markdown>
          </Suspense>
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
