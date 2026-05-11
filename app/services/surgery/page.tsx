import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function SurgeryPage() {
  return (
    <ServicePageTemplate
      title="Surgical Theatre"
      description="The main surgical theatre at Tanaka Nursing Home is a sterile, technologically advanced environment equipped to handle a wide range of major and minor operative procedures. With stringent adherence to WHO surgical safety checklists, our multidisciplinary team of consultant surgeons, anesthesiologists, and specialized scrub nurses works cohesively to ensure excellent clinical outcomes."
      conditions={[
        "General open and minimally invasive surgery",
        "Gynecological and obstetric operations (incl. CS)",
        "Orthopedic fracture repair and joint procedures",
        "Emergency and trauma surgical interventions",
        "Minor day-case surgeries and biopsies"
      ]}
      expectations={[
        "Comprehensive pre-anesthetic medical assessment",
        "Expert administration of regional or general anesthesia",
        "Dedicated post-anesthesia care unit (PACU) recovery",
        "Detailed post-operative pain management protocols"
      ]}
      equipment={[
        "Advanced Life-Support Anesthesia Machines",
        "Minimally Invasive Surgical Towers",
        "Shadowless LED Surgical Lighting Systems"
      ]}
      image="https://images.unsplash.com/photo-1583324113626-70df0f4deaab?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
