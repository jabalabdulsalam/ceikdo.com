import { LocaleLink, Tag, pressable } from "./ui.jsx";
import { formatDate, pick, useLang } from "../i18n/lang.js";
import { useT } from "../i18n/messages.js";
import { readTime } from "../content.jsx";

export default function ArticleCard({ article }) {
  const t = useT();
  const lang = useLang();
  return (
    <LocaleLink
      to={`/articles/${article.slug}`}
      className={`flex flex-col rounded-xs border-2 border-ink bg-paper p-6 ${pressable}`}
    >
      <div className='mb-4 flex items-center gap-3 text-xs uppercase text-muted'>
        <Tag accent='teal'>{pick(article.category, lang)}</Tag>
        {readTime(pick(article.body, lang), lang)}
      </div>
      <h3 className='text-lg font-medium uppercase leading-snug'>{pick(article.title, lang)}</h3>
      <p className='mt-2 text-sm text-muted'>{pick(article.excerpt, lang)}</p>
      <div className='mt-auto flex items-center justify-between pt-5 text-sm'>
        <time className='text-muted' dateTime={article.date}>
          {formatDate(article.date, lang)}
        </time>
        <span className='font-medium uppercase underline underline-offset-4'>{t("articles.read")}</span>
      </div>
    </LocaleLink>
  );
}
