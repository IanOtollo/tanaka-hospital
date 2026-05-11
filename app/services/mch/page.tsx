import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function MCHPage() {
  return (
    <ServicePageTemplate
      title="Mother & Child Health (MCH)"
      description="The Mother and Child Health (MCH) clinic at Tanaka is a dedicated pillar of preventive healthcare in Busia. We focus on the holistic well-being of infants, toddlers, and nursing mothers. By tracking critical developmental milestones, administering KEPI-approved immunizations, and offering specialized maternal nutritional guidance, we ensure a strong, healthy foundation for every child."
      conditions={[
        "Routine childhood immunizations (KEPI schedule)",
        "Growth and developmental milestone tracking",
        "Maternal nutritional counseling",
        "Management of common childhood illnesses",
        "Lactation and breastfeeding support"
      ]}
      expectations={[
        "Welcoming, child-friendly consultation rooms",
        "Meticulous tracking in the official MCH booklet",
        "Direct consultations with pediatric specialists",
        "Empathetic, supportive maternal guidance"
      ]}
      equipment={[
        "Digital Pediatric Scales & Stadiometers",
        "WHO-Compliant Cold Chain Vaccine Storage",
        "Advanced Pediatric Assessment Tools"
      ]}
      image="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
