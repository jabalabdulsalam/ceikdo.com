import { PageHeader, Section } from "../components/ui.jsx";
import ServiceGrid from "../components/ServiceGrid.jsx";
import Cta from "../components/Cta.jsx";
import { useT } from "../i18n/messages.js";

export default function Service() {
  const t = useT();
  return (
    <>
      <PageHeader
        eyebrow={t("service.eyebrow")}
        title={t("service.title")}
        description={t("service.desc")}
      />
      <Section tone='white'>
        <ServiceGrid />
      </Section>
      <Cta />
    </>
  );
}
