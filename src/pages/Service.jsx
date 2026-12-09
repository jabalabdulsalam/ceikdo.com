import { PageHeader, Section } from "../components/ui.jsx";
import ServiceGrid from "../components/ServiceGrid.jsx";
import Cta from "../components/Cta.jsx";

export default function Service() {
  return (
    <>
      <PageHeader
        eyebrow='Pricing'
        title='Service'
        description='Services and price estimates. The final price will be adjusted based on the scope of work.'
      />
      <Section tone='white'>
        <ServiceGrid />
      </Section>
      <Cta />
    </>
  );
}
