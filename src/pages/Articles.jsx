import { PageHeader, Section } from "../components/ui.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import { articles } from "../data/portfolio.js";

export default function Articles() {
  return (
    <>
      <PageHeader
        eyebrow='Writing'
        title='Articles'
        description='Practical insights and lessons learned from web development, software engineering, and artificial intelligence.'
      />

      <Section tone='white'>
        <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
        </div>
      </Section>
    </>
  );
}
