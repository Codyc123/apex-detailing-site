export default function ReviewsEmbed() {
  return (
    <div className="rounded-3xl border border-white/10 bg-black p-4 md:p-6">
      <p className="text-sm text-white/70">
        Paste your Google Reviews / Maps embed iframe below.
      </p>

      {/* Replace EVERYTHING inside this div with your iframe embed */}
      <div className="mt-4 aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
        <div className="flex h-full items-center justify-center text-white/40 text-sm">
          Google Reviews Embed Goes Here
        </div>
      </div>

      <p className="mt-3 text-xs text-white/50">
        Tip: use the “Share → Embed a map” option from Google Maps.
      </p>
    </div>
  );
}