import { SectionContainer } from "../../components/ui/SectionContainer";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { ServiceCard } from "../../components/ui/ServiceCard";
import { useLanguage } from "../../hooks/useLanguage";

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <SectionContainer id="services" className="bg-surface text-center">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow={t.services.eyebrow} title={t.services.title} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {t.services.items.map((service) => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
