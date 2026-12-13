import { Sparkles, Tag, ArrowUpRight } from "lucide-react";

export default function FeaturedDeals() {
  return (
    <section id="deals" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Deal Card 1 - Dark Espresso */}
        <div className="group relative overflow-hidden rounded-3xl bg-stone-900 p-6 text-white shadow-lg sm:p-8">
          <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-bold text-orange-300 ring-1 ring-orange-400/30">
                <Sparkles className="h-3.5 w-3.5" />
                Weekend Feast Bundle
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold leading-snug sm:text-3xl">
                25% Off Smash Burgers &amp; Truffle Fries
              </h3>
              <p className="mt-2 text-sm text-stone-300">
                Includes two double smash burgers, rosemary fries, and two craft sodas.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-orange-400/60 bg-stone-800 px-3.5 py-2 text-xs font-bold tracking-wider text-orange-300">
                  <Tag className="h-3.5 w-3.5" />
                  CODE: FEAST25
                </span>
                <a
                  href="#menu"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-orange-500"
                >
                  <span>Claim Deal</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-xl sm:w-44">
              <img
                src={process.env.PUBLIC_URL + "/images/dish-burger.jpg"}
                alt="Weekend Smash Burger Bundle"
                className="h-40 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-44"
              />
            </div>
          </div>
        </div>

        {/* Deal Card 2 - Warm Terracotta / Cream */}
        <div className="group relative overflow-hidden rounded-3xl border border-orange-200/80 bg-gradient-to-br from-orange-50 via-amber-50 to-white p-6 text-stone-900 shadow-sm sm:p-8">
          <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                Fresh Bowls · Free Delivery
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-stone-900 sm:text-3xl">
                $5 Off Your First Coastal Poke Bowl
              </h3>
              <p className="mt-2 text-sm text-stone-600">
                Wild-caught salmon, avocado, mango, and yuzu ponzu prepared fresh on order.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-stone-300 bg-white px-3.5 py-2 text-xs font-bold tracking-wider text-stone-800">
                  <Tag className="h-3.5 w-3.5 text-orange-600" />
                  CODE: FRESH5
                </span>
                <a
                  href="#menu"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-orange-600"
                >
                  <span>Explore Bowls</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="shrink-0 overflow-hidden rounded-2xl border border-stone-200 shadow-md sm:w-44">
              <img
                src="/images/dish-poke.jpg"
                alt="Fresh Salmon Poke Bowl Deal"
                className="h-40 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-44"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
