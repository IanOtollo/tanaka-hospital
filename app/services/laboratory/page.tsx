import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function LaboratoryPage() {
  return (
    <ServicePageTemplate
      title="Diagnostic Laboratory"
      description="Tanaka Nursing Home houses a fully equipped, modern diagnostic laboratory that operates 24 hours a day. We provide a wide range of tests with high precision and fast turnaround times, essential for accurate clinical diagnosis and treatment planning. Our lab is staffed by certified laboratory scientists and follows strict quality control protocols."
      conditions={[
        "Routine blood work",
        "Biochemical analysis",
        "Microbiology and cultures",
        "Hematology profiles",
        "Histopathology referrals"
      ]}
      expectations={[
        "Professional specimen collection",
        "Strict confidentiality of results",
        "Digital reporting for doctors",
        "Rapid results for emergency cases"
      ]}
      equipment={[
        "Automated Hematology Analyzer",
        "Biochemistry Machine",
        "High-Resolution Microscopes"
      ]}
      image="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
