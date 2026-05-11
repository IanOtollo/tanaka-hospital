import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function MaternityPage() {
  return (
    <ServicePageTemplate
      title="Maternity & Obstetrics"
      description="Tanaka Nursing Home is renowned for its excellence in maternal and child health. We offer a supportive and safe environment for expectant mothers, from prenatal clinics to delivery and postpartum care. Our maternity unit is staffed by experienced obstetricians and midwives who prioritize the safety and comfort of both mother and child."
      conditions={[
        "Antenatal care and monitoring",
        "Normal and high-risk deliveries",
        "Cesarean sections",
        "Postnatal care and support",
        "Neonatal monitoring"
      ]}
      expectations={[
        "Compassionate midwifery care",
        "Private delivery rooms",
        "Lactation support and counseling",
        "Newborn screening and vaccinations"
      ]}
      equipment={[
        "Fetal Heart Monitors",
        "Neonatal Incubators",
        "Modern Delivery Beds"
      ]}
      image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
    />
  );
}
