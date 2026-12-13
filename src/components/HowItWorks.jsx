import { Bike, ChefHat, CheckCircle2, Compass, Utensils } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Choose Your Craving",
    description:
      "Browse chef-curated menus across smash burgers, handmade pasta, fresh poke bowls, and late-night desserts.",
    icon: Utensils,
    accent: "bg-orange-50 text-orange-600 border-orange-200",
  },
  {
    step: "02",
    title: "Fire-Cooked Fresh",
    description:
      "Your meal starts cooking only after your ticket lands—packed in insulated, eco-vented boxes to lock in texture.",
    icon: ChefHat,
    accent: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    step: "03",
    title: "Delivered in 25 Min",
    description:
      "Dedicated neighborhood couriers bring your order straight from the kitchen pass to your doorstep while steaming hot.",
    icon: Bike,
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-stone-200/80 bg-[#FFFDF9] py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Seamless Experience
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
            From Kitchen Pass to Your Table
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-500 sm:text-base">
            Three effortless steps built around hot food, crisp textures, and zero guesswork.
          </p>
        </div>

        {/* 3-Step Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-3xl border border-stone-200/80 bg-white p-7 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${item.accent}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-serif text-3xl font-bold text-stone-200">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Static Live Order Status Preview Strip */}
        <div className="mt-10 rounded-3xl border border-stone-200 bg-stone-900 p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-600 text-white">
                <Compass className="h-6 w-6" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                    ● Sample Live Tracking
                  </span>
                  <span className="text-xs text-stone-400">Order #CT-4092</span>
                </div>
                <h3 className="mt-1.5 font-serif text-xl font-bold">
                  Out for delivery — arriving in 8 minutes
                </h3>
                <p className="mt-0.5 text-xs text-stone-400">
                  Courier Marcus R. is 0.6 miles away on Oakridge Blvd
                </p>
              </div>
            </div>

            {/* Static Progress Steps */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span className="font-semibold text-stone-200">Confirmed</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span className="font-semibold text-stone-200">Fire-Cooked</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                <span className="font-bold text-orange-300">On the Way</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
