import { Container, PageHeader } from "../components/ui.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import { useContent } from "../content.jsx";
import { useT } from "../i18n/messages.js";

export default function Articles() {
  const t = useT();
  const { articles } = useContent();
  return (
    <>
      <PageHeader title={t("articles.title")} description={t("articles.desc")} />
      <Container className='grid gap-6 pb-16 md:grid-cols-2'>
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </Container>
    </>
  );
}
