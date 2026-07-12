"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PackageSearch, ChevronLeft, ChevronRight } from "lucide-react";
import type { Product, ProductsResponse } from "@/app/actions/products";
import { useTranslation } from "@/lib/useTranslation";
import { ProductCard } from "./ProductCard";
import { ProductModal } from "./ProductModal";

interface ProductGridProps {
  data: ProductsResponse;
  search: string;
  category: string;
}

export function ProductGrid({ data, search, category }: ProductGridProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { tr } = useTranslation();
  const [selected, setSelected] = useState<Product | null>(null);

  const { products, pagination } = data;
  const { page, totalPages, total, hasMore } = pagination;

  const goToPage = (p: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (p > 1) params.set("page", String(p));
    else params.delete("page");
    router.push(`/?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-4">
        <PackageSearch className="w-16 h-16 text-gray-300 dark:text-zinc-600 mb-4" />
        <h3 className="text-lg font-semibold text-gray-700 dark:text-zinc-200">{tr("noProducts")}</h3>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-2 max-w-sm">
          {search ? tr("noProductsSearch") : category ? tr("noProductsCategory") : tr("noProductsEmpty")}
        </p>
      </div>
    );
  }

  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {products.map((product) => (
          <ProductCard
            key={product.id || product._id}
            product={product}
            onView={setSelected}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <nav
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4"
          aria-label="Pagination"
        >
          <p className="text-sm text-gray-500 dark:text-zinc-400 order-2 sm:order-1">
            {tr("pageOf")} {page} {tr("of")} {totalPages} · {total.toLocaleString()} {tr("productsItems")}
          </p>

          <div className="flex items-center gap-1 order-1 sm:order-2">
            <PageBtn
              disabled={page <= 1}
              onClick={() => goToPage(page - 1)}
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </PageBtn>

            {pageNumbers.map((n, i) =>
              n === "…" ? (
                <span key={`ellipsis-${i}`} className="px-2 text-gray-400">
                  …
                </span>
              ) : (
                <PageBtn
                  key={n}
                  active={n === page}
                  onClick={() => goToPage(n as number)}
                >
                  {n}
                </PageBtn>
              )
            )}

            <PageBtn
              disabled={!hasMore && page >= totalPages}
              onClick={() => goToPage(page + 1)}
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </PageBtn>
          </div>
        </nav>
      )}

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </>
  );
}

function PageBtn({
  children,
  onClick,
  disabled,
  active,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
  "aria-label"?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-current={active ? "page" : undefined}
      className={`min-w-[36px] h-9 px-2 rounded-lg text-sm font-medium transition-all ${
        active
          ? "bg-green-600 text-white shadow-sm"
          : disabled
            ? "text-gray-300 cursor-not-allowed"
            : "text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800"
      }`}
    >
      {children}
    </button>
  );
}

function getPageNumbers(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "…")[] = [1];
  if (current > 3) pages.push("…");
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push("…");
  pages.push(total);
  return pages;
}




