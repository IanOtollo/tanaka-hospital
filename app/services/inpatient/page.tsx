import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function InpatientPage() {
  return (
    <ServicePageTemplate
      title="Inpatient Services"
      description="Our Inpatient Department provides high-quality clinical care for patients who require hospitalization. With a capacity of over 100 beds, including general wards and private rooms, we offer a healing environment supported by 24/7 nursing and medical supervision. Our clinical teams work collaboratively to monitor progress and provide comprehensive treatment plans for a wide range of medical conditions."
      conditions={[
        "Post-surgical recovery",
        "Management of chronic illness flares",
        "Severe infection treatment",
        "Critical care monitoring",
        "Maternal and neonatal care"
      ]}
      expectations={[
        "24/7 Professional nursing care",
        "Daily rounds by consultant doctors",
        "Personalized nutritional meal plans",
        "Continuous monitoring of vital signs"
      ]}
      equipment={[
        "Patient Monitoring Systems",
        "Adjustable Hospital Beds",
        "Oxygen Delivery Systems"
      ]}
      image="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
