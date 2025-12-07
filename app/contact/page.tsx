"use client";

import { site } from "@/lib/site";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thanks! Your request was submitted. (Demo form)");
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
        Contact / Booking
      </h1>
      <p className="mt-3 max-w-2xl text-white/75">
        Tell us about your vehicle and what you’re looking for. We’ll respond within 24 hours.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <form
          className="rounded-3xl border border-white/10 bg-black p-6 space-y-4"
          onSubmit={handleSubmit}
        >
          <div>
            <label className="text-sm text-white/80">Name</label>
            <input
              required
              className="mt-1 w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-white outline-none focus:border-white/40"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="text-sm text-white/80">Phone or Email</label>
            <input
              required
              className="mt-1 w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-white outline-none focus:border-white/40"
              placeholder="you@email.com"
            />
          </div>

          <div>
            <label className="text-sm text-white/80">Vehicle</label>
            <input
              className="mt-1 w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-white outline-none focus:border-white/40"
              placeholder="Year / Make / Model"
            />
          </div>

          <div>
            <label className="text-sm text-white/80">Service</label>
            <select className="mt-1 w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-white outline-none focus:border-white/40">
              <option>Ceramic Coating</option>
              <option>PPF</option>
              <option>Window Tint</option>
              <option>Interior Detail</option>
              <option>Exterior Detail</option>
              <option>Not sure yet</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-white/80">Message</label>
            <textarea
              rows={5}
              className="mt-1 w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-white outline-none focus:border-white/40"
              placeholder="What results are you after? Any concerns (swirls, chips, stains, etc.)?"
            />
          </div>

          <button className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90 transition">
            Send Request
          </button>
          <p className="text-xs text-white/50">
            (This demo form doesn’t send yet — I can wire it to email/CRM next.)
          </p>
        </form>

        <div className="rounded-3xl border border-white/10 bg-white text-black p-6">
          <h2 className="text-xl font-semibold">Shop Info</h2>
          <div className="mt-3 space-y-2 text-sm text-black/70">
            <p><span className="font-medium text-black">Location:</span> {site.city}</p>
            <p><span className="font-medium text-black">Hours:</span> {site.hours}</p>
            <p><span className="font-medium text-black">Phone:</span> {site.phone}</p>
            <p><span className="font-medium text-black">Email:</span> {site.email}</p>
          </div>

          <div className="mt-6 rounded-2xl bg-black p-5 text-white">
            <p className="text-sm font-semibold">Same-week appointments available</p>
            <p className="mt-1 text-sm text-white/80">
              For faster booking, call or text and we’ll lock in a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
