import { Link } from "react-router-dom";
import { Tag } from "./ui.jsx";

export default function ArticleCard({ article }) {
  return (
    <Link
      to={`/articles/${article.slug}`}
      className='flex flex-col rounded-card border border-fog bg-white p-6 text-ink transition hover:border-stone hover:shadow-soft'
    >
      <div className='mb-4 flex items-center gap-3 text-xs text-graphite'>
        <Tag tone='light'>{article.category}</Tag>
        {article.readTime}
      </div>
      <h3 className='text-lg font-medium'>{article.title}</h3>
      <p className='mt-2 text-graphite'>{article.excerpt}</p>
      <div className='mt-auto flex items-center justify-between pt-5 text-sm'>
        <time className='text-graphite' dateTime={article.date}>
          {article.date}
        </time>
        <span className='text-ink underline underline-offset-4'>Read</span>
      </div>
    </Link>
  );
}
