import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function RenalDialysisPage() {
  return (
    <ServicePageTemplate
      title="Renal Dialysis Unit"
      description="Our specialized Renal Unit provides life-sustaining dialysis treatment for patients with chronic kidney disease and acute renal failure. We offer a comfortable and supportive environment, with modern dialysis machines and a team of nephrology-trained nurses and consultants."
      conditions={[
        "Chronic Kidney Disease (CKD)",
        "End-Stage Renal Disease (ESRD)",
        "Acute Kidney Injury",
        "Fluid and electrolyte management",
        "Pre-transplant care"
      ]}
      expectations={[
        "Scheduled dialysis sessions",
        "Continuous vital sign monitoring",
        "Nutritional counseling for renal diet",
        "Collaboration with nephrologists"
      ]}
      equipment={[
        "Modern Dialysis Machines",
        "Advanced Water Purification System",
        "Emergency Backup Power"
      ]}
      image="https://images.unsplash.com/photo-1579154235884-331505f56284?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
