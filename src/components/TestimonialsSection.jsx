import { Quote, Star } from "lucide-react";
import { REVIEWS } from "../data/menuData";

export default function TestimonialsSection() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Loved Locally
          </p>
          <h2 className="mt-1 font-serif text-3xl font-bold text-stone-900">
            What Diners Are Saying
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-stone-700 shadow-sm">
          <div className="flex items-center gap-0.5 text-amber-400">
            <Star className="h-3.5 w-3.5 fill-amber-400" />
            <Star className="h-3.5 w-3.5 fill-amber-400" />
            <Star className="h-3.5 w-3.5 fill-amber-400" />
            <Star className="h-3.5 w-3.5 fill-amber-400" />
            <Star className="h-3.5 w-3.5 fill-amber-400" />
          </div>
          <span>4.9 / 5 across 12,400+ orders</span>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {REVIEWS.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-stone-200" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-stone-600">
                &ldquo;{review.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold ${review.badgeBg}`}
                >
                  {review.initials}
                </span>
                <div>
                  <p className="text-sm font-bold text-stone-900">{review.name}</p>
                  <p className="text-[11px] text-stone-400">{review.location}</p>
                </div>
              </div>
              <span className="rounded-full bg-stone-100 px-2.5 py-1 text-[11px] font-semibold text-stone-600">
                {review.dish}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
