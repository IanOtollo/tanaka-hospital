import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function FamilyPlanningPage() {
  return (
    <ServicePageTemplate
      title="Family Planning"
      description="Our family planning clinic provides confidential and comprehensive reproductive health services. We offer a wide range of contraceptive methods and professional counseling to help individuals and couples make informed decisions about their reproductive future."
      conditions={[
        "Contraceptive counseling",
        "Birth control methods",
        "Reproductive health education",
        "Pre-conception counseling",
        "Fertility awareness"
      ]}
      expectations={[
        "Strict confidentiality",
        "Comprehensive method overview",
        "Professional medical insertion",
        "Follow-up and side effect management"
      ]}
      equipment={[
        "Contraceptive Supplies",
        "Insertion & Removal Kits",
        "Educational Materials"
      ]}
      image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
    />
  );
}
