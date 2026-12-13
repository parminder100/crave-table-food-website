import { CheckCircle2, Clock, MapPin, Receipt, Sparkles, X } from "lucide-react";

export default function OrderSuccessModal({ isOpen = true, onClose, ...props }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-success-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/55 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-6 shadow-2xl sm:p-8">
        {/* Top Accent Strip */}
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-emerald-500 via-orange-500 to-amber-400" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order confirmation"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Success Icon & Eyebrow */}
        <div className="flex flex-col items-center text-center">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/60">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/25">
              <CheckCircle2 className="h-8 w-8" />
            </span>
          </div>

          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200/80">
            <Sparkles className="h-3.5 w-3.5" />
            Order Confirmed
          </span>

          <h2
            id="order-success-title"
            className="mt-3 font-serif text-2xl font-bold leading-snug text-stone-900 sm:text-[1.65rem]"
          >
            Your order has been placed successfully!
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-stone-500">
            Thank you for ordering with CraveTable. Our kitchen has received your ticket and started preparing your meal fresh.
          </p>
        </div>

        {/* Static Order Receipt Summary */}
        <div className="mt-6 rounded-2xl border border-stone-200/80 bg-[#FAF7F2] p-4">
          <div className="flex items-center justify-between border-b border-stone-200/80 pb-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-stone-500">
              <Receipt className="h-3.5 w-3.5 text-orange-600" />
              Order ID
            </span>
            <span className="font-bold tracking-wide text-stone-900">#CT-4092</span>
          </div>

          <div className="mt-3 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-stone-500">
                <Clock className="h-3.5 w-3.5 text-orange-600" />
                Estimated Delivery
              </span>
              <span className="font-bold text-emerald-700">20–25 min</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex shrink-0 items-center gap-1.5 text-stone-500">
                <MapPin className="h-3.5 w-3.5 text-orange-600" />
                Delivering To
              </span>
              <span className="truncate font-semibold text-stone-800">
                742 Evergreen Ave
              </span>
            </div>

            <div className="flex items-baseline justify-between border-t border-stone-200/80 pt-2.5">
              <span className="text-sm font-bold text-stone-900">Total Paid</span>
              <span className="font-serif text-lg font-bold text-stone-900">${props?.completeOrderTotal}</span>
            </div>
          </div>
        </div>

        {/* Static Action Buttons */}
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={onClose}
            className="flex flex-1 items-center justify-center rounded-2xl bg-orange-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-600/20 transition hover:bg-orange-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
