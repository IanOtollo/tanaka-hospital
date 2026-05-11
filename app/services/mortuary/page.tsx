import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function MortuaryPage() {
  return (
    <ServicePageTemplate
      title="Mortuary Services"
      description="Tanaka Nursing Home provides respectful and professional mortuary services. We understand the sensitivity of these moments and are committed to providing dignified care, preservation, and support to families during their time of loss."
      conditions={[
        "Professional preservation",
        "Dignified handling",
        "Body preparation",
        "Viewing arrangements",
        "Transportation coordination"
      ]}
      expectations={[
        "Respectful and empathetic staff",
        "Hygienic and modern facility",
        "Clear documentation support",
        "Privacy and support for families"
      ]}
      equipment={[
        "Climate-Controlled Cabinets",
        "Professional Embalming Tools",
        "Viewing Suite"
      ]}
      image="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
