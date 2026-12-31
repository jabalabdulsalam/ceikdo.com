import { Container, Button } from "../components/ui.jsx";
import { useT } from "../i18n/messages.js";

export default function NotFound() {
  const t = useT();
  return (
    <Container className="py-4 lg:py-6">
      <div className="card px-6 py-24 text-center">
      <h1 className="text-[56px] font-semibold leading-none text-brand">404</h1>
      <p className="mt-4 uppercase text-muted">{t("notFound.text")}</p>
      <Button to="/" className="mt-8">
        {t("notFound.back")}
      </Button>
      </div>
    </Container>
  );
}
