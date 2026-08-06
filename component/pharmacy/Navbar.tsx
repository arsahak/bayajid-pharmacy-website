"use client";

import { NAV_ITEMS, PHARMACY } from "@/lib/pharmacy";
import { useTranslation } from "@/lib/useTranslation";
import { useCart } from "@/lib/CartContext";
import { AlertTriangle, Cross, MapPin, Menu, Package, Phone, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { LocaleThemeControls } from "./LocaleThemeControls";
import { CartDrawer } from "./CartDrawer";
import { CartCheckoutModal } from "./CartCheckoutModal";

export function Navbar() {
  const { tr } = useTranslation();
  const { totalItems, isCartOpen, openCart, closeCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-zinc-950 shadow-sm border-b border-gray-100 dark:border-zinc-800">
      <div className="bg-green-800 dark:bg-green-950 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{PHARMACY.address.full}</span>
            <span className="sm:hidden">{PHARMACY.address.full}</span>
          </span>
          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={`tel:${PHARMACY.phoneTel}`}
              className="flex items-center gap-1.5 font-semibold hover:text-green-100 transition-colors"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden sm:inline">{tr("emergency")}:</span>
              {PHARMACY.phone}
            </a>
            <span className="hidden md:inline text-green-100">
              {tr("openHours")} {PHARMACY.hours}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-3 lg:gap-4">
          <a href="/" className="flex items-center gap-2 shrink-0" onClick={closeMobile}>
            <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center shadow-sm">
              <Cross className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-sm leading-tight text-green-800 dark:text-green-400">
                {tr("brandShort")}
              </div>
              <div className="text-[10px] text-gray-500 dark:text-zinc-400 leading-tight">
                {tr("brandTagline")}
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-gray-600 dark:text-zinc-300 hover:text-green-700 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/50 rounded-lg transition-colors"
              >
                {tr(link.labelKey)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 ml-auto">
            <LocaleThemeControls compact />

            <a
              href="/orders"
              className="p-2.5 rounded-xl text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
              aria-label={tr("myOrders")}
              title={tr("myOrders")}
            >
              <Package className="w-5 h-5" />
            </a>

            <button
              type="button"
              onClick={openCart}
              className="relative p-2.5 rounded-xl text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
              aria-label={tr("cart")}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4.5 h-4.5 px-1 flex items-center justify-center text-[10px] font-bold rounded-full bg-green-600 text-white">
                  {totalItems}
                </span>
              )}
            </button>

            <a
              href={`tel:${PHARMACY.phoneTel}`}
              className="hidden sm:inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors shrink-0"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:inline">{tr("call")}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800"
              aria-label={tr("menu")}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden mt-4 pb-2 border-t border-gray-100 dark:border-zinc-800 pt-4 space-y-3">
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  className="px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-zinc-200 hover:bg-green-50 dark:hover:bg-green-950/40 hover:text-green-800 dark:hover:text-green-400 rounded-lg"
                >
                  {tr(link.labelKey)}
                </a>
              ))}
            </nav>

            <a
              href={`tel:${PHARMACY.phoneTel}`}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-red-600 text-white font-semibold"
            >
              <AlertTriangle className="w-4 h-4" />
              {tr("emergency")}: {PHARMACY.phone}
            </a>
            <a
              href={`tel:${PHARMACY.phoneTel}`}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-600 text-white font-semibold"
            >
              <Phone className="w-4 h-4" />
              {tr("call")} {PHARMACY.phone}
            </a>
          </div>
        )}
      </div>

      <CartDrawer open={isCartOpen} onClose={closeCart} />
      <CartCheckoutModal />
    </header>
  );
}



