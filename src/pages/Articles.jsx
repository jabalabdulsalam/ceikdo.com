import { Page } from "../components/Bento.jsx";
import ArticleCard from "../components/ArticleCard.jsx";
import { useContent } from "../content.jsx";
import { useT } from "../i18n/messages.js";

export default function Articles() {
  const t = useT();
  const { articles } = useContent();
  return (
    <Page title={t("articles.title")} description={t("articles.desc")}>
      <div className='grid gap-4 md:grid-cols-2'>
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </Page>
  );
}
