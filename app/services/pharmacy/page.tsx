import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function PharmacyPage() {
  return (
    <ServicePageTemplate
      title="24-Hour Pharmacy"
      description="Our on-site pharmacy ensures that all patients have immediate access to essential medications, whether prescribed during an outpatient visit or an inpatient stay. We stock a wide range of authentic pharmaceuticals, including critical care medications, and our pharmacists provide professional counseling on dosage, side effects, and storage."
      conditions={[
        "Prescription medication dispensing",
        "Over-the-counter medicine",
        "Chronic medication management",
        "Pharmaceutical counseling",
        "Inpatient medication supply"
      ]}
      expectations={[
        "24/7 availability of essential drugs",
        "Verification of prescriptions",
        "Clear labeling and dosage instructions",
        "Privacy during consultation"
      ]}
      equipment={[
        "Climate-Controlled Storage",
        "Digital Inventory Management",
        "Point of Sale Systems"
      ]}
      image="https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=2069&auto=format&fit=crop"
    />
  );
}
