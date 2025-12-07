import ServiceHero from "@/components/ServiceHero";
import ServiceContent from "@/components/ServiceContent";
import CTA from "@/components/CTA";

export default function Page() {
  return (
    <>
      <ServiceHero
        title="Ceramic Coating"
        subtitle="A durable, liquid-glass layer that bonds to your clear coat to enhance gloss and protect against UV, chemicals, and environmental fallout."
      />

      <ServiceContent
        intro="Ceramic coating is a semi-permanent protective layer applied to your vehicle’s paint. Once cured, it forms a hard, hydrophobic shell that resists contaminants and makes washing dramatically easier. It doesn’t replace proper maintenance — it makes it simpler and safer."
        benefits={[
          "Deep, reflective gloss that stays sharp for years",
          "Hydrophobic surface that repels water, dirt, and road film",
          "UV resistance that slows fading and oxidation",
          "Chemical protection from bird droppings, salt, and bugs",
          "Reduced wash time and fewer swirl marks",
        ]}
        process={[
          "Foam pre-wash + two-bucket contact wash",
          "Iron removal + clay decontamination",
          "Multi-stage paint correction (as needed)",
          "Panel wipe to ensure perfect bonding",
          "Coating application and controlled cure",
          "Final inspection and aftercare handoff",
        ]}
        faqs={[
          {
            q: "How long does it last?",
            a: "Typical lifespan is 2–5+ years depending on package, mileage, and maintenance.",
          },
          {
            q: "Can you coat new cars?",
            a: "Yes — new paint benefits the most since correction is minimal and protection starts early.",
          },
          {
            q: "Does it prevent scratches?",
            a: "It helps resist micro-marring but won’t stop rock chips. For impact protection, pair with PPF.",
          },
          {
            q: "How do I maintain it?",
            a: "Hand washes with pH-neutral soap, avoiding automatic brushes. We provide an aftercare guide.",
          },
        ]}
      />

      <CTA />
    </>
  );
}
