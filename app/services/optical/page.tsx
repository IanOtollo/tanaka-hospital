import ServicePageTemplate from "@/components/services/ServicePageTemplate";

export default function OpticalPage() {
  return (
    <ServicePageTemplate
      title="Optical Services"
      description="Our optical department provides comprehensive eye care services, including vision testing, diagnosis of eye conditions, and a wide selection of corrective eyewear. We are dedicated to preserving and improving your vision using modern diagnostic tools and expert care."
      conditions={[
        "Refractive errors (Myopia, etc.)",
        "Cataract screening",
        "Glaucoma monitoring",
        "Eye infections and allergies",
        "Age-related macular degeneration"
      ]}
      expectations={[
        "Thorough eye examination",
        "Accurate lens prescriptions",
        "Frames and lens selection",
        "Specialist referral if needed"
      ]}
      equipment={[
        "Autorefractor",
        "Slit Lamp Biomicroscope",
        "Tonometer"
      ]}
      image="https://images.unsplash.com/photo-1574689049868-e94ed5301745?q=80&w=2070&auto=format&fit=crop"
    />
  );
}
