"use client";

import { useEffect } from "react";
import { X, Minus, Plus, Trash2, ShoppingCart, Package, Tag } from "lucide-react";
import { useCart } from "@/lib/CartContext";
import { useTranslation } from "@/lib/useTranslation";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { tr } = useTranslation();
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalPrice,
    totalSavings,
    discountedItemCount,
    openCheckout,
  } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const formatCurrency = (amount: number) => `৳${amount.toFixed(2)}`;

  const handleConfirmOrder = () => {
    onClose();
    openCheckout();
  };

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal
        aria-label={tr("yourCart")}
        className="relative w-full sm:max-w-md h-full bg-white dark:bg-zinc-900 shadow-2xl flex flex-col animate-in slide-in-from-right duration-200"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-zinc-800">
          <h2 className="text-lg font-bold text-gray-900 dark:text-zinc-50 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-green-600 dark:text-green-400" />
            {tr("yourCart")}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-600 dark:text-zinc-300 transition-colors"
            aria-label={tr("close")}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <Package className="w-14 h-14 text-gray-300 dark:text-zinc-600 mb-4" />
            <h3 className="text-base font-semibold text-gray-700 dark:text-zinc-200">
              {tr("cartEmpty")}
            </h3>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">{tr("cartEmptyDesc")}</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 rounded-xl border border-gray-100 dark:border-zinc-800"
                >
                  <div className="w-14 h-14 rounded-lg bg-gray-50 dark:bg-zinc-800 flex items-center justify-center shrink-0 overflow-hidden">
                    {item.mainImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.mainImage}
                        alt={item.name}
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <Package className="w-6 h-6 text-gray-300 dark:text-zinc-600" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-zinc-100 line-clamp-2 leading-snug">
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors shrink-0"
                        aria-label={tr("remove")}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {item.originalPrice > item.price && (
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-400">
                          -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                        </span>
                        <span className="text-xs text-gray-400 dark:text-zinc-500 line-through">
                          {formatCurrency(item.originalPrice)}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center rounded-lg bg-gray-100 dark:bg-zinc-800">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-600 dark:text-zinc-300 hover:text-red-500"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-gray-900 dark:text-zinc-100">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-gray-600 dark:text-zinc-300 hover:text-green-600"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-green-700 dark:text-green-400">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={clearCart}
                className="w-full text-xs font-medium text-gray-400 hover:text-red-500 transition-colors py-2"
              >
                {tr("clearCart")}
              </button>
            </div>

            <div className="border-t border-gray-100 dark:border-zinc-800 px-5 py-4 space-y-3">
              {totalSavings > 0 && (
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-100 dark:border-green-900/50">
                  <span className="text-xs font-semibold text-green-700 dark:text-green-400 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    {discountedItemCount} {tr("itemsOnDiscount")}
                  </span>
                  <span className="text-xs font-bold text-green-700 dark:text-green-400">
                    {tr("youSaved")} {formatCurrency(totalSavings)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500 dark:text-zinc-400">
                  {tr("cartSubtotal")}
                </span>
                <div className="text-right">
                  <span className="text-lg font-bold text-gray-900 dark:text-zinc-50">
                    {formatCurrency(totalPrice)}
                  </span>
                  {totalSavings > 0 && (
                    <div className="text-xs text-gray-400 dark:text-zinc-500 line-through">
                      {formatCurrency(totalPrice + totalSavings)}
                    </div>
                  )}
                </div>
              </div>

              <p className="text-xs text-gray-500 dark:text-zinc-400">{tr("cartCheckoutNote")}</p>

              <button
                type="button"
                onClick={handleConfirmOrder}
                className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white text-sm font-semibold transition-colors"
              >
                {tr("confirmOrder")}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
