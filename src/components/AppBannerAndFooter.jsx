import { Mail, MapPin, Phone, Smartphone, UtensilsCrossed } from "lucide-react";

export default function AppBannerAndFooter() {
  return (
    <>
      {/* Newsletter / Mobile App Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-6 py-10 text-white shadow-xl sm:px-12 sm:py-14">
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                <Smartphone className="h-3.5 w-3.5" />
                Order Faster on Mobile
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                Get secret chef drops &amp; free delivery perks every week.
              </h2>
              <p className="mt-2.5 max-w-xl text-sm text-orange-50">
                Join 45,000+ local food lovers receiving weekly menu previews and instant $10 welcome credit.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-col gap-2.5 rounded-2xl bg-white/95 p-2 shadow-lg sm:flex-row sm:items-center">
                <input
                  type="email"
                  placeholder="you@example.com"
                  aria-label="Email address for weekly deals"
                  className="flex-1 bg-transparent px-3.5 py-2.5 text-sm font-medium text-stone-900 placeholder:text-stone-400 focus:outline-none"
                />
                <span className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-stone-800">
                  Join Table
                </span>
              </div>
              <p className="mt-2.5 text-xs text-orange-100">
                Available on iOS &amp; Android · Zero spam, unsubscribe anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-800 bg-stone-950 text-stone-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a href="#top" className="inline-flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 text-white">
                  <UtensilsCrossed className="h-5 w-5" />
                </span>
                <span className="font-serif text-xl font-bold text-white">
                  Crave<span className="text-orange-500">Table</span>
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-400">
                Neighborhood culinary kitchens crafting elevated comfort food—delivered warm to your doorstep.
              </p>
              <div className="mt-5 space-y-2 text-xs text-stone-400">
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-orange-500" />
                  <span>742 Evergreen Ave, Suite 2B, Midtown</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-orange-500" />
                  <span>(555) 019-2834 · Daily 10:30 AM – 11:30 PM</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-orange-500" />
                  <span>hello@cravetable.example</span>
                </p>
              </div>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Explore
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-400">
                <li>
                  <a href="#menu" className="hover:text-orange-400">
                    Full Menu
                  </a>
                </li>
                <li>
                  <a href="#categories" className="hover:text-orange-400">
                    Cuisines
                  </a>
                </li>
                <li>
                  <a href="#deals" className="hover:text-orange-400">
                    Weekly Deals
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-orange-400">
                    Diner Reviews
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Partner Kitchens
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-400">
                <li>Ember &amp; Brioche</li>
                <li>Kona Fresh Kitchen</li>
                <li>Nonna&apos;s Copper Pot</li>
                <li>Mercado Fuego</li>
                <li>Velvet Crumb Bakery</li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Accepted Payments
              </h4>
              <p className="mt-4 text-xs leading-relaxed text-stone-400">
                Fast contactless checkout with major cards and digital wallets.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-bold text-stone-200">
                <span className="rounded-lg border border-stone-800 bg-stone-900 px-3 py-1.5">
                  VISA
                </span>
                <span className="rounded-lg border border-stone-800 bg-stone-900 px-3 py-1.5">
                  Mastercard
                </span>
                <span className="rounded-lg border border-stone-800 bg-stone-900 px-3 py-1.5">
                  Apple Pay
                </span>
                <span className="rounded-lg border border-stone-800 bg-stone-900 px-3 py-1.5">
                  Google Pay
                </span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-800/80 pt-6 text-xs text-stone-500 sm:flex-row">
            <p>&copy; 2026 CraveTable Kitchens. Static UI Showcase.</p>
            <div className="flex gap-6">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Allergen Guide</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
