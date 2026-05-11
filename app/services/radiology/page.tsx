import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function RadiologyPage() {
  return (
    <ServicePageTemplate
      title="Radiology & Diagnostic Imaging"
      description="The Radiology Department at Tanaka Nursing Home offers advanced diagnostic imaging services critical for accurate medical diagnoses and treatment planning. Staffed by highly skilled radiographers and utilizing low-dose, high-resolution equipment, we provide rapid and precise scan results for both outpatients and emergency cases."
      conditions={[
        "Skeletal fractures and orthopedic injuries",
        "Abdominal and pelvic abnormalities",
        "Pulmonary and chest conditions",
        "Obstetric (pregnancy) ultrasound monitoring",
        "Cardiac screening and activity assessment"
      ]}
      expectations={[
        "Swift, painless, and non-invasive imaging",
        "Strict adherence to radiation safety protocols",
        "Detailed, professional radiologist reports",
        "Instant digital transfer of images to your doctor"
      ]}
      equipment={[
        "High-Frequency Digital X-ray Machines",
        "3D/4D High-Resolution Ultrasound Scanners",
        "Advanced ECG & Cardiac Monitors"
      ]}
      image="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
