import { PageHeader, Section } from "../components/ui.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import { useContent } from "../content.jsx";
import { useT } from "../i18n/messages.js";

export default function Articles() {
  const t = useT();
  const { articles } = useContent();
  return (
    <>
      <PageHeader
        eyebrow={t("articles.eyebrow")}
        title={t("articles.title")}
        description={t("articles.desc")}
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
