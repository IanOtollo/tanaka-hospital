import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function FamilyPlanningPage() {
  return (
    <ServicePageTemplate
      title="Family Planning"
      description="Tanaka Nursing Home provides confidential, non-judgmental, and comprehensive family planning services. We offer a full spectrum of modern contraceptive methods tailored to individual health profiles and family goals. Our dedicated counselors ensure you have accurate information to make the best reproductive health decisions for your future."
      conditions={[
        "Personalized contraceptive counseling",
        "Insertion & removal of implants and IUDs",
        "Injectables, oral pills, and barrier methods",
        "Pre-conception health evaluations",
        "Fertility awareness and counseling"
      ]}
      expectations={[
        "Absolute privacy and strict confidentiality",
        "Comprehensive side-effect management",
        "Professional medical insertion by specialists",
        "Supportive, stigma-free environment"
      ]}
      equipment={[
        "WHO-Approved Contraceptive Supplies",
        "Sterile Insertion & Removal Kits",
        "Private Counseling Suites"
      ]}
      image="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
