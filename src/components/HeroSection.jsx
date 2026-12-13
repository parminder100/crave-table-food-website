import { ArrowRight, Clock, Flame, MapPin, ShieldCheck, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-stone-200/70 bg-gradient-to-b from-[#FAF7F2] via-[#FFFDF9] to-[#FAF7F2]">
      {/* Subtle decorative glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        {/* Left Copy & Static Address Bar */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-xs font-semibold text-orange-700">
            <Flame className="h-3.5 w-3.5 fill-orange-500 text-orange-600" />
            <span>Fresh chef-crafted kitchens · Zero compromise on heat</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-stone-900 sm:text-5xl lg:text-[3.5rem]">
            Crave-worthy meals,{" "}
            <span className="italic text-orange-600">plated hot</span> to your door.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            Order from neighborhood flame-grills, artisanal pasta kitchens, and coastal poke bars—crafted to order and delivered in under 25 minutes.
          </p>

          {/* Static Delivery Address Search Bar */}
          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-2 shadow-lg shadow-stone-900/5 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-3 px-3 py-2">
              <MapPin className="h-5 w-5 shrink-0 text-orange-600" />
              <input
                type="text"
                placeholder="Enter your delivery street address..."
                aria-label="Delivery address"
                className="w-full bg-transparent text-sm font-medium text-stone-800 placeholder:text-stone-400 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <a
                href="#menu"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm shadow-orange-600/25 transition hover:bg-orange-700 sm:w-auto"
              >
                <span>Order Now</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Trust Highlights */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-stone-200/80 pt-6 sm:max-w-lg">
            <div>
              <div className="flex items-center gap-1.5 text-lg font-extrabold text-stone-900 sm:text-xl">
                <span>4.9</span>
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              </div>
              <p className="mt-0.5 text-xs text-stone-500">12,400+ verified reviews</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-lg font-extrabold text-stone-900 sm:text-xl">
                <Clock className="h-4 w-4 text-orange-600" />
                <span>22 min</span>
              </div>
              <p className="mt-0.5 text-xs text-stone-500">Average courier ETA</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-lg font-extrabold text-stone-900 sm:text-xl">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Free</span>
              </div>
              <p className="mt-0.5 text-xs text-stone-500">Delivery on orders $25+</p>
            </div>
          </div>
        </div>

        {/* Right Bento Food Photography Showcase */}
        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
            {/* Main Featured Burger Card */}
            <div className="relative col-span-7 overflow-hidden rounded-3xl border border-stone-200/70 bg-stone-900 shadow-xl">
              <img
                src={process.env.PUBLIC_URL + "/images/dish-burger.jpg"}
                alt="Double Truffle Smash Burger with crispy fries"
                className="h-72 w-full object-cover transition duration-500 hover:scale-105 sm:h-96"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent p-5 text-white">
                <span className="inline-block rounded-full bg-orange-600 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                  Most Ordered
                </span>
                <p className="mt-1.5 font-serif text-lg font-bold leading-snug">
                  Double Truffle Smash
                </p>
                <p className="text-xs text-stone-300">Ember &amp; Brioche · $16.50</p>
              </div>
            </div>

            {/* Right Stack: Poke & Pasta */}
            <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
              <div className="relative flex-1 overflow-hidden rounded-3xl border border-stone-200/70 bg-white shadow-lg">
                <img
                  src={process.env.PUBLIC_URL + "/images/dish-poke.jpg"}
                  alt="Fresh Atlantic Salmon and Mango Poke Bowl"
                  className="h-36 w-full object-cover transition duration-500 hover:scale-105 sm:h-44"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 to-transparent p-3.5 text-white">
                  <p className="text-sm font-bold">Salmon Mango Poke</p>
                  <p className="text-[11px] text-emerald-300">540 kcal · $18.00</p>
                </div>
              </div>

              <div className="relative flex-1 overflow-hidden rounded-3xl border border-stone-200/70 bg-white shadow-lg">
                <img
                  src={process.env.PUBLIC_URL + "/images/dish-pasta.jpg"}
                  alt="Creamy Rigatoni Alla Vodka with Burrata"
                  className="h-36 w-full object-cover transition duration-500 hover:scale-105 sm:h-44"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 to-transparent p-3.5 text-white">
                  <p className="text-sm font-bold">Rigatoni Alla Vodka</p>
                  <p className="text-[11px] text-amber-200">Fresh Basil · $17.25</p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Static Live Badge */}
          <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white/95 px-4 py-3 shadow-md backdrop-blur sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0">
            <div className="flex items-center gap-3">
              <img
                src={process.env.PUBLIC_URL + "/images/dish-tacos.jpg"}
                alt="Crispy Birria Street Tacos"
                className="h-11 w-11 rounded-xl object-cover"
              />
              <div>
                <p className="text-xs font-bold text-stone-900">
                  Birria Tacos &amp; Molten Lava Cake
                </p>
                <p className="text-[11px] text-stone-500">
                  Fresh batch firing now in Midtown kitchens
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              ● Open Now
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
