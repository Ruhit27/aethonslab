import { SERVICES } from "./content";
import { SectionHead } from "./kit";
import { TabPanel } from "./TabPanel";

export function ServicesSection() {
  return (
    <section id="services" className="sec">
      <div className="shell">
        <SectionHead eyebrow={SERVICES.eyebrow} title={SERVICES.title} lead={SERVICES.lead} center />
        <TabPanel tabs={SERVICES.tabs} label="What you get" />
      </div>
    </section>
  );
}
