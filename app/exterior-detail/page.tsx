import ServiceHero from "@/components/ServiceHero";
import ServiceContent from "@/components/ServiceContent";
import CTA from "@/components/CTA";

export default function Page() {
  return (
    <>
      <ServiceHero
        title="Exterior Detailing"
        subtitle="Safe wash, decontamination, and finishing to make paint look crisp and defect-free."
      />

      <ServiceContent
        intro="Exterior detailing restores clarity and depth to your paint. We remove contamination safely, correct defects when needed, and lock in gloss with durable protection."
        benefits={[
          "Removes bonded contaminants and road film",
          "Enhances gloss and clarity",
          "Reduces swirl marks and haze",
          "Protective sealant for easier maintenance",
          "Perfect prep for ceramic or PPF",
        ]}
        process={[
          "Foam pre-soak + contact wash",
          "Iron removal + clay treatment",
          "Paint inspection under lighting",
          "Polish/correct as needed",
          "Protective sealant applied",
          "Final detail of trim, wheels, and glass",
        ]}
        faqs={[
          {
            q: "Do you correct swirls?",
            a: "Yes — one-step or multi-step correction available.",
          },
          {
            q: "How often should I do this?",
            a: "Every 3–6 months for most drivers.",
          },
          {
            q: "Does this include wheels?",
            a: "Yes, deep wheel and tire cleaning is included.",
          },
          {
            q: "Can you do engine bays?",
            a: "Available as an add-on upon request.",
          },
        ]}
      />

      <CTA />
    </>
  );
}
