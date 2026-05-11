import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function MCHPage() {
  return (
    <ServicePageTemplate
      title="Mother & Child Health"
      description="Our Mother and Child Health (MCH) clinic is dedicated to the well-being of mothers and their children. We provide essential services including immunizations, developmental monitoring, and nutritional guidance to ensure a healthy start for every child."
      conditions={[
        "Childhood vaccinations",
        "Growth and development monitoring",
        "Maternal nutritional counseling",
        "Common childhood illnesses",
        "Breastfeeding support"
      ]}
      expectations={[
        "Child-friendly environment",
        "Accurate record keeping (MCH booklet)",
        "Expert pediatric advice",
        "Supportive maternal care"
      ]}
      equipment={[
        "Growth Monitoring Scales",
        "Cold Chain Vaccine Storage",
        "Pediatric Assessment Tools"
      ]}
      image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
    />
  );
}
