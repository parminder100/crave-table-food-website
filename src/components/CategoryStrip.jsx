import { CATEGORIES } from "../data/menuData";

export default function CategoryStrip() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Explore Cravings
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
            Browse by Cuisine
          </h2>
        </div>
        <p className="text-sm text-stone-500">
          Curated dishes across 7 signature kitchen styles
        </p>
      </div>

      {/* Static Category Pills */}
      <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
        {CATEGORIES.map((category) => (
          <a
            key={category.id}
            href="#menu"
            className={`group flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 transition ${
              category.active
                ? "border-stone-900 bg-stone-900 text-white shadow-md shadow-stone-900/10"
                : "border-stone-200 bg-white text-stone-800 hover:border-orange-300 hover:bg-orange-50/40"
            }`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-100 text-lg group-hover:scale-105 transition">
              {category.emoji}
            </span>
            <div>
              <p className="text-sm font-bold leading-tight">{category.name}</p>
              <p
                className={`text-[11px] font-medium ${
                  category.active ? "text-stone-300" : "text-stone-400"
                }`}
              >
                {category.count} items
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
