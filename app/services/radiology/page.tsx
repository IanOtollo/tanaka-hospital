import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function RadiologyPage() {
  return (
    <ServicePageTemplate
      title="Radiology & Imaging"
      description="Our Radiology department provides essential diagnostic imaging services to support accurate clinical decision-making. Equipped with modern technology and staffed by expert radiologists and radiographers, we ensure high-quality imaging and precise reporting."
      conditions={[
        "Bone fractures and injuries",
        "Abdominal and pelvic imaging",
        "Chest conditions",
        "Pregnancy monitoring (Ultrasound)",
        "Cardiac screening (ECG)"
      ]}
      expectations={[
        "Quick and painless imaging",
        "Safe exposure levels",
        "Professional reporting",
        "Digital storage of images"
      ]}
      equipment={[
        "Digital X-ray Machine",
        "High-Resolution Ultrasound",
        "ECG & EEG Monitors"
      ]}
      image="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
