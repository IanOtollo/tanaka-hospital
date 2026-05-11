import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function RenalDialysisPage() {
  return (
    <ServicePageTemplate
      title="Renal Dialysis Unit"
      description="The specialized Renal Unit at Tanaka Nursing Home offers life-sustaining hemodialysis treatment for patients dealing with acute renal failure and end-stage chronic kidney disease (CKD). Operating under stringent SHA/SHIF accreditation, our state-of-the-art facility provides a comfortable, sterile, and highly supportive environment for consistent renal care."
      conditions={[
        "Chronic Kidney Disease (CKD) management",
        "End-Stage Renal Disease (ESRD)",
        "Acute Kidney Injury (AKI) interventions",
        "Fluid overload and electrolyte imbalances",
        "Pre-transplant and post-transplant monitoring"
      ]}
      expectations={[
        "Pre-scheduled, structured dialysis sessions",
        "Continuous multi-parameter vital sign monitoring",
        "Personalized nutritional counseling for renal diets",
        "Direct collaboration with consulting nephrologists"
      ]}
      equipment={[
        "High-Efficiency Hemodialysis Machines",
        "Advanced Reverse Osmosis Water Purification",
        "Automated Emergency Power Backup"
      ]}
      image="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
