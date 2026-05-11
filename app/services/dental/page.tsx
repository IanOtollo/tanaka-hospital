import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function DentalPage() {
  return (
    <ServicePageTemplate
      title="Dental Services"
      description="Our dental clinic provides high-quality oral healthcare for patients of all ages. From routine cleanings and check-ups to advanced restorative and cosmetic procedures, our dental team is committed to helping you achieve and maintain a healthy, beautiful smile."
      conditions={[
        "Dental caries (cavities)",
        "Periodontal (gum) disease",
        "Tooth extractions",
        "Root canal therapy",
        "Dental scaling and polishing"
      ]}
      expectations={[
        "Comprehensive oral examination",
        "Pain-free dental procedures",
        "Oral hygiene education",
        "Follow-up care recommendations"
      ]}
      equipment={[
        "Modern Dental Chairs",
        "Digital Intraoral X-rays",
        "Ultrasonic Scalers"
      ]}
      image="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
