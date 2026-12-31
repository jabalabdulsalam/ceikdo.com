import { Page } from "../components/Bento.jsx";
import ServiceGrid from "../components/ServiceGrid.jsx";
import { useT } from "../i18n/messages.js";

export default function Service() {
  const t = useT();
  return (
    <Page title={t("service.title")} description={t("service.desc")}>
      <ServiceGrid />
    </Page>
  );
}
