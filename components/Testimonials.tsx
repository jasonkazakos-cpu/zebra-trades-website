import { Star, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/site";
import { googleReviews } from "@/data/reviews";

// Real reviews copied word for word from the Zebra Trades Google Business
// Profile. Edit data/reviews.ts to add or swap reviews.
// No review/rating structured data on purpose: Google does not allow a
// business to mark up reviews of itself, and doing so risks a penalty.

function GoogleG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function GoogleRatingBadge({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href={siteConfig.googleReadReviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 rounded-sm border px-4 py-2.5 transition-colors ${
        dark
          ? "border-white/20 bg-white/5 text-white hover:border-white/50"
          : "border-line bg-paper text-ink hover:border-ink"
      }`}
    >
      <GoogleG className="size-6 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className="flex items-center gap-1.5">
          <span className="font-display text-lg font-bold">
            {siteConfig.googleRating.toFixed(1)}
          </span>
          <span className="flex gap-0.5 text-[#FBBC04]" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-current" strokeWidth={0} />
            ))}
          </span>
        </span>
        <span className={`text-xs ${dark ? "text-white/70" : "text-slate"}`}>
          {siteConfig.googleReviewCount} Google reviews
        </span>
      </span>
    </a>
  );
}

export default function Testimonials() {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <GoogleRatingBadge />
        <a
          href={siteConfig.googleReadReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline-offset-4 hover:underline"
        >
          Read all {siteConfig.googleReviewCount} reviews on Google
          <ExternalLink className="size-3.5" />
        </a>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {googleReviews.map((r) => (
          <figure
            key={r.name}
            className="flex flex-col rounded-sm border border-line bg-paper p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5 text-[#FBBC04]" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" strokeWidth={0} />
                ))}
              </div>
              <GoogleG className="size-5" />
            </div>
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
              &ldquo;{r.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 border-t border-line pt-4 text-sm">
              <span className="font-display font-bold uppercase tracking-tight text-ink">
                {r.name}
              </span>
              {r.context && <span className="text-slate"> &middot; {r.context}</span>}
              <p className="mt-0.5 font-mono text-xs uppercase tracking-wide text-slate">
                {r.service} &middot; Google review
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="mt-6 text-sm text-slate">
        Had work done by us?{" "}
        <a
          href={siteConfig.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ink underline underline-offset-4"
        >
          Leave us a Google review
        </a>
      </p>
    </div>
  );
}
