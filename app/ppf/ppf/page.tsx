import ServiceHero from "@/components/ServiceHero";
import ServiceContent from "@/components/ServiceContent";
import CTA from "@/components/CTA";

export default function Page() {
  return (
    <>
      <ServiceHero
        title="Paint Protection Film (PPF)"
        subtitle="Virtually invisible, self-healing film that protects paint from rock chips, abrasions, and road debris."
      />

      <ServiceContent
        intro="PPF is a thick, flexible urethane film that acts like armor for your vehicle. It absorbs impacts, resists staining, and self-heals light swirls with heat. Great for daily drivers, exotics, and anyone who wants paint to stay perfect."
        benefits={[
          "Stops most rock chips and road rash",
          "Self-healing surface removes light swirls",
          "High-gloss clarity with near-invisible edges",
          "UV and stain resistance",
          "Protects high-impact zones or the entire vehicle",
        ]}
        process={[
          "Paint-safe wash and surface prep",
          "Measured custom pattern layout",
          "Slip/tack installation for perfect alignment",
          "Edge wrapping where possible",
          "Heat set, detail, and final QC inspection",
        ]}
        faqs={[
          {
            q: "What areas do you cover?",
            a: "We offer partial front, full front, track packs, or full wraps.",
          },
          {
            q: "Will it yellow or peel?",
            a: "High-quality film resists yellowing; correct installation prevents lifting.",
          },
          {
            q: "Can PPF go over ceramic?",
            a: "Film goes first, then we can coat the film for easier cleaning.",
          },
          {
            q: "How long does PPF last?",
            a: "Typically 5–10 years depending on film type and exposure.",
          },
        ]}
      />

      <CTA />
    </>
  );
}
