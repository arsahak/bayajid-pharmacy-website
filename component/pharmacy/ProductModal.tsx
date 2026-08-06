"use client";

import { useEffect, useState } from "react";
import {
  X,
  Package,
  Building2,
  Tag,
  Pill,
  Barcode,
  AlertCircle,
  Phone,
  ShoppingCart,
  ShoppingBag,
  Check,
} from "lucide-react";
import type { Product } from "@/app/actions/products";
import { PHARMACY } from "@/lib/pharmacy";
import { useTranslation } from "@/lib/useTranslation";
import { getPriceInfo } from "@/lib/pricing";
import { useCart } from "@/lib/CartContext";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { tr } = useTranslation();
  const { addToCart, openCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  // Reset the "added" confirmation whenever a different product opens
  useEffect(() => {
    setJustAdded(false);
  }, [product]);

  if (!product) return null;

  const inStock = product.stock > 0;
  const priceInfo = getPriceInfo(product);

  const handleAddToCart = () => {
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleOrderNow = () => {
    addToCart(product);
    onClose();
    openCart();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal
        aria-labelledby="product-modal-title"
        className="relative w-full sm:max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-zinc-900 rounded-t-3xl sm:rounded-2xl shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-600 dark:text-zinc-300 transition-colors"
          aria-label={tr("close")}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative aspect-video sm:aspect-[16/10] bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950/40 dark:to-teal-950/40 flex items-center justify-center border-b border-gray-100 dark:border-zinc-800">
          {product.mainImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.mainImage}
              alt={product.name}
              className="w-full h-full object-contain p-8 max-h-64"
            />
          ) : (
            <Package className="w-20 h-20 text-green-300" />
          )}
          {priceInfo.hasDiscount && (
            <span className="absolute top-4 right-16 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              -{priceInfo.percentOff}%
            </span>
          )}
        </div>

        <div className="p-6 space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950/50 px-2.5 py-1 rounded-md">
            {product.category}
          </span>
          <h2
            id="product-modal-title"
            className="text-xl font-bold text-gray-900 dark:text-zinc-50 pr-8"
          >
            {product.name}
          </h2>

          {product.genericName && (
            <div className="flex gap-2 text-sm text-gray-600 bg-gray-50 rounded-xl p-3">
              <Pill className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-gray-400 uppercase">{tr("modalGeneric")}</p>
                <p>{product.genericName}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Detail icon={Building2} label={tr("modalBrand")} value={product.brand} />
            <Detail icon={Tag} label={tr("modalUnit")} value={product.unit} />
            {product.barcode && (
              <Detail
                icon={Barcode}
                label={tr("modalBarcode")}
                value={product.barcode}
                className="col-span-2"
              />
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-bold text-green-700 dark:text-green-400">
                  ৳{priceInfo.finalPrice.toFixed(2)}
                </p>
                {priceInfo.hasDiscount && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-700 border border-red-200">
                    -{priceInfo.percentOff}%
                  </span>
                )}
              </div>
              {priceInfo.hasDiscount && (
                <p className="text-sm text-gray-400 dark:text-zinc-500 line-through">
                  ৳{product.price.toFixed(2)}
                </p>
              )}
              <p className="text-xs text-gray-400 dark:text-zinc-500">{tr("modalPricePer")} {product.unit}</p>
            </div>
            <span
              className={`text-sm font-semibold px-3 py-1.5 rounded-full ${
                inStock
                  ? "bg-green-50 dark:bg-green-950/50 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800"
                  : "bg-red-50 dark:bg-red-950/50 text-red-600 border border-red-200 dark:border-red-900"
              }`}
            >
              {inStock ? `${product.stock} ${tr("inStock")}` : tr("outOfStock")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!inStock}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                justAdded
                  ? "bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-400"
                  : "bg-green-50 dark:bg-green-950/50 hover:bg-green-100 dark:hover:bg-green-950 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  {tr("addedToCart")}
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  {tr("addToCart")}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleOrderNow}
              disabled={!inStock}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-green-600 hover:bg-green-700 text-white"
            >
              <ShoppingBag className="w-4 h-4" />
              {tr("orderNow")}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex gap-2 items-start rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/50 p-3 text-sm text-amber-800 dark:text-amber-200 flex-1">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>{tr("modalVisitNote")}</p>
            </div>
            <a
              href={`tel:${PHARMACY.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 shrink-0 px-4 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700"
            >
              <Phone className="w-4 h-4" />
              {PHARMACY.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
  className = "",
}: {
  icon: typeof Tag;
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={`bg-gray-50 dark:bg-zinc-800 rounded-xl p-3 ${className}`}>
      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </div>
      <p className="text-sm font-medium text-gray-800 dark:text-zinc-200">{value}</p>
    </div>
  );
}







