import ServiceHero from "@/components/ServiceHero";
import ServiceContent from "@/components/ServiceContent";
import CTA from "@/components/CTA";

export default function Page() {
  return (
    <>
      <ServiceHero
        title="Interior Detailing"
        subtitle="Deep clean, sanitize, and restore every surface for a like-new cabin."
      />

      <ServiceContent
        intro="Interior detailing targets everything you touch and breathe. We use steam, extraction, and pH-balanced cleaners to safely remove stains, odors, and buildup while preserving materials."
        benefits={[
          "Removes stains, spills, and embedded dirt",
          "Sanitizes high-touch areas and vents",
          "Restores leather/plastics to a natural finish",
          "Improves air quality and odor control",
          "Ideal for resale prep or a fresh reset",
        ]}
        process={[
          "Thorough vacuum and debris removal",
          "Steam clean seams, cracks, and high-touch zones",
          "Shampoo/extract carpets and upholstery",
          "Leather cleaned + conditioned",
          "Trim, glass, and final wipe-down",
        ]}
        faqs={[
          {
            q: "Can you remove pet hair?",
            a: "Yes — we use specialized tools for embedded hair.",
          },
          {
            q: "Do you get rid of smoke odors?",
            a: "We reduce them greatly; severe cases may need ozone.",
          },
          {
            q: "How long does it take?",
            a: "Most interiors take 3–6 hours depending on condition.",
          },
          {
            q: "Is it safe for Alcantara/leather?",
            a: "Yes, we use material-specific products and methods.",
          },
        ]}
      />

      <CTA />
    </>
  );
}
