import ServiceHero from "@/components/ServiceHero";
import CTA from "@/components/CTA";
import ReviewsEmbed from "@/components/ReviewsEmbed";

export default function ReviewsPage() {
  return (
    <>
      <ServiceHero
        title="Google Reviews"
        subtitle="Real feedback from real clients. See why drivers trust us for long-term protection and showroom finishes."
      />

      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16 text-white">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold">What customers are saying</h2>
            <p className="mt-3 text-white/75 leading-relaxed">
              We take pride in precision work and consistent results. Here are our latest Google reviews.
            </p>

            <div className="mt-6">
              <ReviewsEmbed />
            </div>
          </div>

          <aside className="h-fit rounded-3xl border border-white/10 bg-white text-black p-6">
            <h3 className="text-lg font-semibold">Leave a review</h3>
            <p className="mt-2 text-sm text-black/70">
              Loved the results? Your review helps small businesses grow and helps other drivers find us.
            </p>

            <a
              href="#"
              className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90 transition"
            >
              Leave a Google Review
            </a>

            <p className="mt-3 text-xs text-black/60">
              (Replace this link with your Google review URL.)
            </p>
          </aside>
        </div>
      </section>

      <CTA />
    </>
  );
}
