"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { useTranslation } from "@/lib/useTranslation";

const DEFAULT_CATEGORIES = [
  "Tablets",
  "SYRUP",
  "CAPSULES",
  "PILL",
  "Cream",
  "Injection",
  "Drops",
  "Surgical",
];

interface CategoryFilterProps {
  categories: string[];
  total: number;
}

export function CategoryFilter({ categories, total }: CategoryFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { tr } = useTranslation();
  const active = searchParams.get("category") ?? "";

  const allCategories = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...categories].filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  const setCategory = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category && category === active) params.delete("category");
    else if (category) params.set("category", category);
    else params.delete("category");
    params.delete("page");
    router.push(`/?${params.toString()}`);
  };

  return (
    <section className="bg-white dark:bg-zinc-950 border-b border-gray-100 dark:border-zinc-800 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="text-lg font-bold text-gray-900 dark:text-zinc-50 flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-green-600 dark:text-green-400" />
            {tr("productsTitle")}
          </h2>
          <span className="text-sm text-gray-500 dark:text-zinc-400 shrink-0">
            {total.toLocaleString()} {tr("productsItems")}
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setCategory("")}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              !active
                ? "bg-green-600 text-white shadow-md shadow-green-200 dark:shadow-green-900/40"
                : "bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-700"
            }`}
          >
            {tr("productsAll")}
          </button>
          {allCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${
                active === cat
                  ? "bg-green-600 text-white shadow-md shadow-green-200 dark:shadow-green-900/40"
                  : "bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
