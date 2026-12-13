import { Clock, Flame, Heart, Plus, Star, Trash2 } from "lucide-react";
import { WISHLIST_ITEMS } from "../data/menuData";

export default function WishlistGrid({...props}) {
  return (
    <div className="mt-8">
      {/* Static Wishlist Summary Strip */}
      <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-rose-200/80 bg-rose-50/60 px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
            <Heart className="h-5 w-5 fill-rose-500 text-rose-500" />
          </span>
          <div>
            <h3 className="font-serif text-lg font-bold text-stone-900">
              Your Saved Wishlist Dishes
            </h3>
            <p className="text-xs text-stone-500">
              {props?.activeWishListDish.length} dishes saved for quick reordering
            </p>
          </div>
        </div>

        {/* <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-rose-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-600">
          <Heart className="h-3.5 w-3.5 fill-rose-500" />
          Static Preview
        </span> */}
      </div>

      {/* Static Wishlist Dish Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {props?.activeWishListDish.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-stone-900/5"
          >
            {/* Dish Image */}
            <div className="relative h-48 overflow-hidden bg-stone-100">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wide shadow-sm ${item.tagTone}`}
                >
                  {item.tag}
                </span>
                <span
                  title="Saved in Wishlist"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-rose-500 shadow-sm backdrop-blur"
                >
                  <Heart className="h-4 w-4 fill-rose-500" />
                </span>
              </div>
              <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-stone-950/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                <Clock className="h-3 w-3 text-orange-400" />
                <span>{item.prepTime}</span>
              </div>
              {/* <div className="absolute bottom-3 right-3.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-stone-700 backdrop-blur-sm">
                {item.savedAt}
              </div> */}
            </div>

            {/* Dish Content */}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                <span className="truncate font-semibold text-orange-600">
                  {item.kitchen}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-stone-800">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {item.rating}
                  <span className="font-normal text-stone-400">({item.reviews})</span>
                </span>
              </div>

              <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-stone-900">
                {item.name}
              </h3>

              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-500">
                {item.description}
              </p>

              {/* Meta tags */}
              <div className="mt-3.5 flex items-center gap-2 text-[11px] font-medium text-stone-500">
                <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-stone-700">
                  <Flame className="h-3 w-3 text-orange-500" />
                  {item.calories}
                </span>
                <span className="rounded-md bg-stone-100 px-2 py-0.5 text-stone-700">
                  {item.dietary}
                </span>
              </div>

              {/* Price & Static Wishlist Actions */}
              <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-extrabold text-stone-900">
                    {item.price}
                  </span>
                  {item.originalPrice && (
                    <span className="text-xs text-stone-400 line-through">
                      {item.originalPrice}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span
                    onClick={()=>props?.handleDeleteWishlist(item)}
                    title="Remove from wishlist"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-stone-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </span>
                  <span className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-stone-900 px-3.5 py-2 text-xs font-bold text-white transition group-hover:bg-orange-600">
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
