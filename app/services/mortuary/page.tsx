import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function MortuaryPage() {
  return (
    <ServicePageTemplate
      title="Mortuary & Funeral Home Services"
      description="Tanaka Nursing Home offers compassionate, respectful, and highly professional mortuary services. We understand the profound sensitivity of bereavement and are dedicated to providing dignified body preservation, secure storage, and supportive arrangements for grieving families during their most difficult times."
      conditions={[
        "Modern cold-room body preservation",
        "Professional embalming and grooming",
        "Post-mortem coordination (upon request)",
        "Secure, climate-controlled storage",
        "Funeral transport and hearse coordination"
      ]}
      expectations={[
        "Maximum dignity and respect for the deceased",
        "Empathetic, discreet staff assistance",
        "Hygienic, odor-free, and well-maintained facility",
        "Assistance with necessary legal documentation"
      ]}
      equipment={[
        "Advanced Climate-Controlled Cold Cabinets",
        "Professional Embalming Station",
        "Private Family Viewing Suite"
      ]}
      image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
