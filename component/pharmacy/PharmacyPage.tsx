"use client";

import { Suspense } from "react";
import type { ProductsResponse } from "@/app/actions/products";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { Services } from "./Services";
import { CategoryFilter } from "./CategoryFilter";
import { ProductGrid } from "./ProductGrid";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { useTranslation } from "@/lib/useTranslation";

interface PharmacyPageProps {
  initialData: ProductsResponse;
  categories: string[];
  initialSearch: string;
  initialCategory: string;
  initialPage: number;
}

export function PharmacyPage({
  initialData,
  categories,
  initialSearch,
  initialCategory,
}: PharmacyPageProps) {
  const { tr } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <Suspense fallback={<NavFallback />}>
        <Navbar />
      </Suspense>

      <Hero />

      <section id="products" className="scroll-mt-28">
        <Suspense fallback={null}>
          <CategoryFilter
            categories={categories}
            total={initialData.pagination.total}
          />
        </Suspense>

        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
          {(initialSearch || initialCategory) && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="text-sm text-gray-500 dark:text-zinc-400">{tr("showingResults")}</span>
              {initialSearch && (
                <span className="text-sm font-medium bg-green-50 dark:bg-green-950/50 text-green-800 dark:text-green-300 px-3 py-1 rounded-full border border-green-200 dark:border-green-800">
                  &quot;{initialSearch}&quot;
                </span>
              )}
              {initialCategory && (
                <span className="text-sm font-medium bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800 capitalize">
                  {initialCategory}
                </span>
              )}
            </div>
          )}

          <Suspense fallback={<GridSkeleton />}>
            <ProductGrid
              data={initialData}
              search={initialSearch}
              category={initialCategory}
            />
          </Suspense>
        </main>
      </section>

      <About />

      <Services />

      <Contact />

      <Footer />
    </div>
  );
}

function NavFallback() {
  return <header className="h-[100px] bg-white dark:bg-zinc-950 border-b border-gray-100 dark:border-zinc-800 animate-pulse" />;
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <div className="aspect-[4/3] rounded-xl skeleton mb-3" />
          <div className="h-4 skeleton rounded w-3/4 mb-2" />
          <div className="h-3 skeleton rounded w-1/2" />
        </div>
      ))}
    </div>
  );
}



