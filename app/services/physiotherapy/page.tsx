import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function PhysiotherapyPage() {
  return (
    <ServicePageTemplate
      title="Physiotherapy"
      description="Our physiotherapy department offers comprehensive rehabilitation services to help patients restore movement and function. Whether recovering from surgery, an injury, or managing a chronic condition, our physiotherapists use evidence-based techniques to improve your quality of life."
      conditions={[
        "Post-operative rehabilitation",
        "Sports injuries",
        "Chronic back and neck pain",
        "Neurological recovery (Stroke)",
        "Arthritis management"
      ]}
      expectations={[
        "Detailed physical assessment",
        "Personalized exercise programs",
        "Manual therapy sessions",
        "Progress tracking and guidance"
      ]}
      equipment={[
        "Therapeutic Ultrasound",
        "TENS Units",
        "Rehabilitation Gym Equipment"
      ]}
      image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
