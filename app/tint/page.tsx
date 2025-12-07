import ServiceHero from "@/components/ServiceHero";
import ServiceContent from "@/components/ServiceContent";
import CTA from "@/components/CTA";

export default function Page() {
  return (
    <>
      <ServiceHero
        title="Window Tint"
        subtitle="Premium film for heat rejection, UV protection, and a cleaner, sharper silhouette."
      />

      <ServiceContent
        intro="Our window tint packages enhance comfort, reduce glare, and protect your interior from fading. We use high-performance films with crisp edges and a dust-controlled install environment."
        benefits={[
          "Blocks up to 99% of harmful UV rays",
          "Significant heat rejection for summer comfort",
          "Reduces glare for safer driving",
          "Protects leather and plastics from fading",
          "Sleek, factory-plus appearance",
        ]}
        process={[
          "Glass cleaned and decontaminated",
          "Precision cut patterns",
          "Dust-controlled application",
          "Edge shrinking for perfect curvature",
          "Final check + cure guidance",
        ]}
        faqs={[
          {
            q: "Is it legal?",
            a: "We install within your state limits or your preference for show use.",
          },
          {
            q: "How long to cure?",
            a: "Usually 2–5 days depending on temperature and humidity.",
          },
          {
            q: "Can I wash my car after tint?",
            a: "Yes, but avoid rolling windows down for 48–72 hours.",
          },
          {
            q: "Do you tint windshields?",
            a: "Yes — we offer clear or light-shade heat-rejecting films where legal.",
          },
        ]}
      />

      <CTA />
    </>
  );
}
