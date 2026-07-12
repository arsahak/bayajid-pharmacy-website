"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LayoutGrid, Search, X } from "lucide-react";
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
  const urlSearch = searchParams.get("search") ?? "";
  const [query, setQuery] = useState(urlSearch);
  const [isPending, startTransition] = useTransition();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep the input in sync if the URL changes from outside (back/forward navigation)
  useEffect(() => {
    setQuery(urlSearch);
  }, [urlSearch]);

  const allCategories = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...categories].filter(Boolean))
  ).sort((a, b) => a.localeCompare(b));

  const setCategory = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category && category === active) params.delete("category");
    else if (category) params.set("category", category);
    else params.delete("category");
    params.delete("page");
    startTransition(() => {
      router.push(`/?${params.toString()}`);
    });
  };

  const runSearch = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value.trim()) params.set("search", value.trim());
    else params.delete("search");
    params.delete("page");
    startTransition(() => {
      router.replace(`/?${params.toString()}`, { scroll: false });
    });
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => runSearch(value), 350);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    runSearch(query);
  };

  const clearSearch = () => {
    setQuery("");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    runSearch("");
  };

  return (
    <section className="bg-white dark:bg-zinc-950 border-b border-gray-100 dark:border-zinc-800 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-gray-900 dark:text-zinc-50 flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-green-600 dark:text-green-400" />
              {tr("productsTitle")}
            </h2>
            <span className="text-sm text-gray-500 dark:text-zinc-400 shrink-0">
              {total.toLocaleString()} {tr("productsItems")}
            </span>
          </div>

          <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-64 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder={tr("searchPlaceholder")}
              className="w-full pl-9 pr-8 py-2 text-sm rounded-lg border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center">
              {isPending ? (
                <span className="w-3.5 h-3.5 border-2 border-green-500 border-t-transparent rounded-full animate-spin" aria-hidden />
              ) : query ? (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-zinc-300"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
            </div>
          </form>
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
