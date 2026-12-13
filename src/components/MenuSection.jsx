import {
  Clock,
  Flame,
  Heart,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import { MENU_ITEMS, WISHLIST_ITEMS } from "../data/menuData";
import { useEffect, useState } from "react";
import './MenuSection.css';
import CartDrawer from "./CartDrawer";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import CategoryStrip from "./CategoryStrip";
import OrderSuccessModal from "./OrderSuccessModal";
import WishlistGrid from "./WishlistGrid";

export default function MenuSection() {
  const [searchDishInput, setSearchDishInput] = useState('');
  const [activeDishTab, setActiveDishTab] = useState(0);
  const [dishCounter, setDishCounter] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [completeOrderTotal, setCompleteOrderTotal] = useState(0);
  const [activeWishListDish, setActiveWishListDish] = useState([]);

  const handleSearchDish = (e) => {
    setSearchDishInput(e.target.value);
  }

  const filterMenuItems = MENU_ITEMS.filter((item) => {
    console.log(item);
    const matchesSearch = item?.name.toLowerCase().includes(searchDishInput.toLowerCase());

    const parts = item.prepTime.split(' ')[0].split('–');

    const prepTime = parseInt(parts[1] || parts[0], 10);

    console.log(prepTime);

    let matchesTab = true;

    if (activeDishTab === 1) {
      matchesTab = prepTime < 20;
    }
    else if (activeDishTab === 2) {
      matchesTab = item.tag === 'High Protein'
    }
    else if (activeDishTab === 3) {
      matchesTab = item.dietary === 'Vegetarian';
    }
    else if (activeDishTab === 4) {
      matchesTab = Number(item.rating) >= 4.8;
    }

    return matchesSearch && matchesTab;
  });


  const DishesTabs = ['Popular', 'Under 20 min', 'High Protein', 'Vegetarian', '4.8★ & Up', 'Wishlist'];


  const handleDishTab = (idx, name) => {
    setActiveDishTab(idx);
  }

  const handleDishIncrement = (item) => {
    setDishCounter((prev) => {
      const existingDish = prev.find((dish) => dish.id === item.id);

      if (existingDish) {
        return prev?.map((dish) => dish.id === item.id ? { ...item, inBagCount: dish.inBagCount + 1 } : dish)
      }
      return [...prev, { ...item, inBagCount: 1 }]
    })
  }

  const handleDishDecrement = (item) => {
    setDishCounter((prev) => prev.map((dish) => dish.id === item.id ? { ...item, inBagCount: Math.max(dish.inBagCount - 1, 0) } : dish).filter((val)=>val.inBagCount > 0))
  }

  console.log(dishCounter);

  const SubTotal = dishCounter.reduce((acc, curr) => {
  console.log("Price1:", curr.price.split('$'));

  return acc + (Number(curr.price.split('$')[1]) * Number(curr.inBagCount));
  }, 0);


  let discount = 6.98;

  let estimatedTax = 3.36;


  let totalPrice = dishCounter.length > 0
  ? (Math.max(SubTotal - discount, 0) + estimatedTax).toFixed(1)
  : 0;

  const handleProceedToCheckOut = () =>{
    setCompleteOrderTotal(totalPrice)
    setShowSuccessModal(true);
    setIsCartOpen(false);
    setDishCounter([]);
  }

  const handleWishListDish = (item) =>{
    setActiveWishListDish((prev)=>{
      if(!prev.some((dish)=>dish.id === item.id)){
        return [...prev,{...item}]
      }
      return prev.filter((val)=>val.id !== item.id)
    });
  };

  const handleDeleteWishlist = (item) =>{
    console.log('sdfljslfjs',item);
    setActiveWishListDish((prev)=>prev.filter((dish)=>dish.id !== item.id))
  }



  console.log('asjdahsdjsa',totalPrice);

  let dataProps = {
    dishCounter,
    handleDishIncrement,
    handleDishDecrement,
    setDishCounter,
    SubTotal,
    handleProceedToCheckOut,
    discount,
    estimatedTax,
    totalPrice,
    completeOrderTotal,
    activeWishListDish,
    handleDeleteWishlist
  }

  console.log('ksdjlksdj',showSuccessModal);

  console.log('djfdhjlkjdslk',totalPrice)

  console.log('sgsgsgsd',activeWishListDish);

  return (
    <>
      <Navbar
        {...dataProps}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectWishlist={() => setActiveDishTab(5)}
        isWishlistActive={activeDishTab === 5}
      />
      <HeroSection />
      <CategoryStrip />
      <section id="menu" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header + Static Dish Search + Filter Pills */}
        <div className="flex flex-col gap-5 border-b border-stone-200 pb-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
                Today&apos;s Kitchen Menu
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-stone-900">
                Chef-Crafted Favorites
              </h2>
              <p className="mt-1 text-sm text-stone-500">
                Prepared fresh to order across our partner kitchens near Midtown
              </p>
            </div>

            {/* Static Search Input (ready for future dish filtering) */}
            <div className="relative w-full md:w-80 lg:w-96">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                id="dish-search"
                onChange={handleSearchDish}
                value={searchDishInput}
                type="search"
                placeholder="Search dishes, kitchens, or ingredients..."
                aria-label="Search dishes"
                className="w-full rounded-2xl border border-stone-200 bg-white py-3 pl-11 pr-4 text-sm font-medium text-stone-800 shadow-sm placeholder:text-stone-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {
              DishesTabs?.map((item, index) => (
                <span key={item} onClick={() => handleDishTab(index, item)} className={`${index === activeDishTab ? 'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold active cursor-pointer' : 'inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 hover:border-orange-300 cursor-pointer'}`}>
                  {index === 0 && (<SlidersHorizontal className="h-3.5 w-3.5" />)}
                  {item === 'Wishlist' && (
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        index === activeDishTab ? 'fill-rose-400 text-rose-400' : 'text-rose-500'
                      }`}
                    />
                  )}
                  {item}
                  {item === 'Wishlist' && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                        index === activeDishTab
                          ? 'bg-rose-500 text-white'
                          : 'bg-rose-50 text-rose-600'
                      }`}
                    >
                      {activeWishListDish.length}
                    </span>
                  )}
                </span>
              ))
            }
          </div>
        </div>

        {/* Full-Width Responsive Menu Grid or Static Wishlist Tab */}
        {activeDishTab === 5 ? (
          <WishlistGrid {...dataProps} />
        ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filterMenuItems.map((item) => {
            const currentDish = dishCounter.find(
              (dish) => dish.id === item.id
            );
            const isWhishListed = activeWishListDish.some((dish)=>dish.id === item.id)
            console.log('sfsfdfsdf',currentDish)
            return (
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
                    <span onClick={()=>handleWishListDish(item)} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-sm backdrop-blur transition hover:text-rose-600">
                      <Heart className={`h-4 w-4 ${isWhishListed ? 'fill-rose-500' : ''}`} />
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-stone-950/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    <Clock className="h-3 w-3 text-orange-400" />
                    <span>{item.prepTime}</span>
                  </div>
                </div>

                {/* Dish Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                    <span className="truncate font-semibold text-orange-600">{item.kitchen}</span>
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

                  {/* Price & Static Add Control */}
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

                    {(currentDish?.inBagCount || 0) ? (
                      <div className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-2.5 py-1.5 text-xs font-bold text-white shadow-sm shadow-orange-600/20">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                          <Minus className="h-3 w-3 cursor-pointer" onClick={() => handleDishDecrement(item)} />
                        </span>
                        <span>{currentDish?.inBagCount || 0}</span>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                          <Plus className="h-3 w-3 cursor-pointer" onClick={() => handleDishIncrement(item)} />
                        </span>
                      </div>
                    ) : (
                      <span className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-3.5 py-2 text-xs font-bold text-white transition group-hover:bg-orange-600">
                        <Plus className="h-3.5 w-3.5" />
                        <span onClick={() => handleDishIncrement(item)}>Add</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        )}
        <CartDrawer {...dataProps} dishCounter={dishCounter} isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        {/* Toggle isOpen={true} or wire to state when ready to show order confirmation */}
        <OrderSuccessModal {...dataProps} isOpen={showSuccessModal} onClose={()=>setShowSuccessModal(false)} />
      </section>
    </>
  );
}
