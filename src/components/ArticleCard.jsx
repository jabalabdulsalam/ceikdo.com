import { Link } from "react-router-dom";
import { Tag, pressable } from "./ui.jsx";

export default function ArticleCard({ article }) {
  return (
    <Link
      to={`/articles/${article.slug}`}
      className={`flex flex-col rounded-xs border-2 border-ink bg-paper p-6 ${pressable}`}
    >
      <div className='mb-4 flex items-center gap-3 text-xs uppercase text-muted'>
        <Tag accent='teal'>{article.category}</Tag>
        {article.readTime}
      </div>
      <h3 className='text-lg font-medium uppercase leading-snug'>{article.title}</h3>
      <p className='mt-2 text-sm text-muted'>{article.excerpt}</p>
      <div className='mt-auto flex items-center justify-between pt-5 text-sm'>
        <time className='text-muted' dateTime={article.date}>
          {article.date}
        </time>
        <span className='font-medium uppercase underline underline-offset-4'>Read →</span>
      </div>
    </Link>
  );
}
