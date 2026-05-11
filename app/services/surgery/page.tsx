import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function SurgeryPage() {
  return (
    <ServicePageTemplate
      title="Surgical Theatre"
      description="Our modern surgical theatre is equipped for a wide range of major and minor surgical procedures. We maintain the highest standards of sterilization and surgical safety, with a team of surgeons, anesthesiologists, and theatre nurses working together to ensure optimal outcomes for all our patients."
      conditions={[
        "General surgery",
        "Gynecological surgery",
        "Orthopedic procedures",
        "Emergency surgical interventions",
        "Minor day surgeries"
      ]}
      expectations={[
        "Thorough pre-operative assessment",
        "Qualified anesthesiology care",
        "Dedicated post-operative recovery",
        "Detailed post-surgical care plan"
      ]}
      equipment={[
        "Advanced Anesthesia Machines",
        "Laparoscopic Surgical Sets",
        "High-Intensity LED Theatre Lights"
      ]}
      image="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
