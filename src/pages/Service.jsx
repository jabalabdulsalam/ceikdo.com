import { Container, PageHeader } from "../components/ui.jsx";
import { ClosingCards } from "../components/Bento.jsx";
import ServiceGrid from "../components/ServiceGrid.jsx";
import { useT } from "../i18n/messages.js";

export default function Service() {
  const t = useT();
  return (
    <>
      <PageHeader title={t("service.title")} description={t("service.desc")} />
      <Container className='pb-6'>
        <ServiceGrid />
      </Container>
      <ClosingCards />
    </>
  );
}
