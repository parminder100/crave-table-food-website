import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Tag,
  Truck,
  X,
} from "lucide-react";
import { ORDER_SUMMARY_ITEMS } from "../data/menuData";
import { useEffect, useState } from "react";

export default function CartDrawer({ isOpen, onClose, dishCounter, ...props }) {
  console.log(ORDER_SUMMARY_ITEMS, dishCounter);
  if (!isOpen) return null;

  // const totalPrice = dishCounter.reduce((acc, curr) => {
  // console.log("Price1:", curr.price.split('$'));

  // return acc + (Number(curr.price.split('$')[1]) * Number(curr.inBagCount));
  // }, 0);
  // console.log('djldjlkdj',totalPrice);

  // let discount = 6.98;

  // let estimatedTax = 3.36;

  console.log('djlkdld',dishCounter,props?.totalPrice);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over Your Order Panel */}
      <aside
        id="order-summary"
        className="relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto bg-white p-6 shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <div>
              <h3 id="cart-drawer-title" className="font-serif text-lg font-bold text-stone-900">
                Your Order
              </h3>
              <p className="text-xs text-stone-500">{dishCounter.length} items · Estimated 20–25 min</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              Free Delivery
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Static Fulfillment Mode Switch */}
        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-stone-100 p-1.5 text-xs font-bold">
          <div className="flex items-center justify-center gap-1.5 rounded-xl bg-white py-2 text-stone-900 shadow-sm">
            <Truck className="h-3.5 w-3.5 text-orange-600" />
            <span>Delivery</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl py-2 text-stone-500">
            <Store className="h-3.5 w-3.5" />
            <span>Pickup (15m)</span>
          </div>
        </div>

        {/* Pre-populated Order Tray Items */}
        <div className="mt-5 flex-1 space-y-4">
          {/* {ORDER_SUMMARY_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3 rounded-2xl border border-stone-100 bg-stone-50/50 p-3"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-stone-900">{item.name}</p>
                <p className="mt-0.5 text-[11px] text-stone-400">{item.options}</p>
                <div className="mt-2.5 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-2.5 py-0.5 text-xs font-bold text-stone-800">
                    <Minus className="h-3 w-3 text-stone-500" />
                    <span>{item.qty}</span>
                    <Plus className="h-3 w-3 text-stone-500" />
                  </div>
                  <span className="text-sm font-bold text-stone-900">{item.price}</span>
                </div>
              </div>
            </div>
          ))} */}
          {dishCounter.length > 0 && ( dishCounter.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3 rounded-2xl border border-stone-100 bg-stone-50/50 p-3"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-stone-900">{item.name}</p>
                <p className="mt-0.5 text-[11px] text-stone-400">{item.options}</p>
                <div className="mt-2.5 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-2.5 py-0.5 text-xs font-bold text-stone-800">
                    <Minus onClick={()=>props?.handleDishDecrement(item)} className="h-3 w-3 text-stone-500" />
                    <span>{item.inBagCount}</span>
                    <Plus onClick={()=>props?.handleDishIncrement(item)} className="h-3 w-3 text-stone-500" />
                  </div>
                  {
                    console.log('adjaldjlakd',typeof item.price, typeof item.inBagCount, Number(item.price) * Number(item.inBagCount))
                  }
                  <span className="text-sm font-bold text-stone-900">${Number(item.price.split('$')[1]) * Number(item.inBagCount)}</span>
                </div>
              </div>
            </div>
          )))}
        </div>

        {/* Bottom Summary & Checkout */}
        <div className="mt-6 border-t border-stone-100 pt-4">
          {/* Static Promo Code Input */}
          <div className="flex items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-stone-50/70 p-2">
            <Tag className="ml-2 h-4 w-4 shrink-0 text-orange-600" />
            <input
              type="text"
              readOnly
              value="CRAVE15"
              aria-label="Promo code"
              className="w-full bg-transparent text-xs font-bold uppercase tracking-wider text-stone-800 focus:outline-none"
            />
            <span className="rounded-xl bg-stone-900 px-3 py-1.5 text-[11px] font-bold text-white">
              Applied
            </span>
          </div>

          {/* Static Price Breakdown */}
          <div className="mt-5 space-y-2.5 text-sm">
            <div className="flex justify-between text-stone-500">
              <span>Subtotal</span>
              <span className="font-semibold text-stone-800">${props?.SubTotal}</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>Promo Discount (CRAVE15)</span>
              <span className="font-semibold text-emerald-600">−${props?.discount}</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>Delivery Fee</span>
              <span className="font-semibold text-emerald-600">Free</span>
            </div>
            <div className="flex justify-between text-stone-500">
              <span>Estimated Tax</span>
              <span className="font-semibold text-stone-800">${props?.estimatedTax}</span>
            </div>
            <div className="flex items-baseline justify-between border-t border-stone-200 pt-3">
              <span className="text-base font-bold text-stone-900">Total</span>
              <span className="font-serif text-2xl font-bold text-stone-900">${dishCounter.length > 0 ? props?.totalPrice : 0}</span>
            </div>
          </div>

          {/* Static Primary CTA */}
          <div className="mt-5">
            <button disabled={dishCounter.length === 0} onClick={props?.handleProceedToCheckOut} className={`${dishCounter.length === 0 ? 'cursor-not-allowed bg-gray-500 hover:bg-gray-500' : ''} flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-orange-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-600/25 transition hover:bg-orange-700`}>
              <span >Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-2.5 text-center text-[11px] text-stone-400">
              Contactless doorstep drop-off · 100% freshness guarantee
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
