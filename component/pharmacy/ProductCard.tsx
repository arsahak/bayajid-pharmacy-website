"use client";

import { useState } from "react";
import { Package, Tag, Building2, ShoppingCart, ShoppingBag, Check } from "lucide-react";
import type { Product } from "@/app/actions/products";
import { useTranslation } from "@/lib/useTranslation";
import { getPriceInfo } from "@/lib/pricing";
import { useCart } from "@/lib/CartContext";

interface ProductCardProps {
  product: Product;
  onView: (product: Product) => void;
}

export function ProductCard({ product, onView }: ProductCardProps) {
  const { tr } = useTranslation();
  const { addToCart, openCart } = useCart();
  const inStock = product.stock > 0;
  const priceInfo = getPriceInfo(product);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleOrderNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    openCart();
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onView(product)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onView(product);
        }
      }}
      className="product-card group cursor-pointer rounded-2xl border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm hover:border-green-200 dark:hover:border-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-950"
    >
      <div className="relative aspect-[4/3] rounded-xl bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950/40 dark:to-teal-950/40 flex items-center justify-center mb-3 border border-green-100/80 dark:border-green-900/50 overflow-hidden">
        {product.mainImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.mainImage}
            alt={product.name}
            className="w-full h-full object-contain p-3"
          />
        ) : (
          <Package className="w-12 h-12 text-green-300 dark:text-green-600 group-hover:text-green-400 transition-colors" />
        )}
        {priceInfo.hasDiscount && (
          <span className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
            -{priceInfo.percentOff}%
          </span>
        )}
      </div>

      <div className="space-y-1.5">
        <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950/50 px-2 py-0.5 rounded-md">
          {product.category}
        </span>
        <h3 className="font-semibold text-sm text-gray-900 dark:text-zinc-100 line-clamp-2 leading-snug group-hover:text-green-800 dark:group-hover:text-green-400 transition-colors">
          {product.name}
        </h3>
        {product.genericName && (
          <p className="text-xs text-gray-500 dark:text-zinc-400 line-clamp-1">{product.genericName}</p>
        )}
        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-zinc-400">
          <Building2 className="w-3 h-3 shrink-0" />
          <span className="line-clamp-1">{product.brand}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-50 dark:border-zinc-800 flex items-end justify-between gap-2">
        <div>
          <p className="text-lg font-bold text-green-700 dark:text-green-400">
            ৳{priceInfo.finalPrice.toFixed(2)}
          </p>
          {priceInfo.hasDiscount && (
            <p className="text-xs text-gray-400 dark:text-zinc-500 line-through">
              ৳{product.price.toFixed(2)}
            </p>
          )}
          <p className="text-[10px] text-gray-400 dark:text-zinc-500">
            {tr("per")} {product.unit}
          </p>
        </div>
        <span
          className={`text-[10px] font-semibold px-2 py-1 rounded-full shrink-0 ${
            inStock
              ? "bg-green-50 dark:bg-green-950/50 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800"
              : "bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400 border border-gray-200 dark:border-zinc-700"
          }`}
        >
          {inStock ? `${product.stock} ${tr("inStock")}` : tr("outOfStock")}
        </span>
      </div>

      <div className="mt-2 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!inStock}
          className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
            justAdded
              ? "bg-green-100 dark:bg-green-950/60 text-green-700 dark:text-green-400"
              : "bg-green-50 dark:bg-green-950/50 hover:bg-green-100 dark:hover:bg-green-950 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              {tr("addedToCart")}
            </>
          ) : (
            <>
              <ShoppingCart className="w-3.5 h-3.5" />
              {tr("addToCart")}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleOrderNow}
          disabled={!inStock}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-green-600 hover:bg-green-700 text-white"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          {tr("orderNow")}
        </button>
      </div>

      <div className="mt-1.5 flex items-center justify-center gap-1 text-[11px] font-medium text-green-600 dark:text-green-400 opacity-0 group-hover:opacity-100 transition-opacity">
        <Tag className="w-3 h-3" />
        {tr("viewDetails")}
      </div>
    </article>
  );
}

