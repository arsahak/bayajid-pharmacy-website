import type { Product } from "@/app/actions/products";

export function getPriceInfo(product: Product) {
  const hasDiscount =
    (!!product.discountPrice && product.discountPrice < product.price) ||
    (!!product.discountPercentage && product.discountPercentage > 0);

  if (!hasDiscount) {
    return { hasDiscount: false as const, finalPrice: product.price };
  }

  const finalPrice =
    product.discountPrice ??
    product.price - (product.price * (product.discountPercentage ?? 0)) / 100;

  const percentOff =
    product.discountPercentage ??
    Math.round(((product.price - finalPrice) / product.price) * 100);

  return { hasDiscount: true as const, finalPrice, percentOff };
}
