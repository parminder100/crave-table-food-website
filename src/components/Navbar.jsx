import { Heart, MapPin, ShoppingCart, Sparkles, UtensilsCrossed } from "lucide-react";
import { WISHLIST_ITEMS } from "../data/menuData";

export default function Navbar({ onOpenCart, onSelectWishlist, isWishlistActive, ...props }) {
  console.log(props?.dishCounter);
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF7F2]/95 backdrop-blur-md">
      {/* Slim Top Utility Strip */}
      <div className="bg-stone-900 px-4 py-1.5 text-[11px] text-stone-300 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-400" />
            <span className="truncate">
              Delivering to <strong className="font-semibold text-white">742 Evergreen Ave</strong>
              <span className="mx-1.5 text-stone-500">·</span>
              <span className="text-emerald-400 font-semibold">20–25 min</span>
            </span>
          </div>
          <div className="hidden items-center gap-1.5 whitespace-nowrap sm:flex">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>
              Free delivery over $25 · Use code <strong className="text-orange-300">CRAVE15</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="flex shrink-0 items-center gap-2.5 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 text-white shadow-sm shadow-orange-600/25 transition group-hover:bg-orange-700">
            <UtensilsCrossed className="h-5 w-5" />
          </span>
          <span className="font-serif text-xl font-bold tracking-tight text-stone-900">
            Crave<span className="text-orange-600">Table</span>
          </span>
        </a>

        {/* Centered Navigation Links */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
          <a href="#categories" className="whitespace-nowrap transition hover:text-orange-600">
            Categories
          </a>
          <a href="#deals" className="whitespace-nowrap transition hover:text-orange-600">
            Deals
          </a>
          <a href="#menu" className="whitespace-nowrap font-semibold text-stone-900 transition hover:text-orange-600">
            Menu
          </a>
          <a
            href="#menu"
            onClick={onSelectWishlist}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-rose-600 ${
              isWishlistActive ? "font-semibold text-rose-600" : ""
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isWishlistActive ? "fill-rose-500 text-rose-500" : "text-rose-500"}`} />
            <span>Wishlist</span>
            <span className="rounded-full bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold leading-none text-rose-600">
              {props?.activeWishListDish.length}
            </span>
          </a>
          <a href="#how-it-works" className="whitespace-nowrap transition hover:text-orange-600">
            How It Works
          </a>
          <a href="#reviews" className="whitespace-nowrap transition hover:text-orange-600">
            Reviews
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#top"
            className="hidden rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 shadow-sm transition hover:border-stone-300 hover:text-stone-900 sm:inline-flex"
          >
            Sign In
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open cart"
            className="inline-flex items-center gap-2.5 rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
          >
            <ShoppingCart className="h-4 w-4 text-orange-400" />
            <span>Cart</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-orange-600 px-1.5 text-[11px] font-bold text-white">
              {props?.dishCounter.length}
            </span>
            <span className="hidden h-4 w-px bg-stone-700 sm:inline-block" />
            <span className="hidden text-orange-300 sm:inline-block">${props?.SubTotal}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
