"use server";

export interface Product {
  _id: string;
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  discountPrice?: number;
  discountPercentage?: number;
  stock: number;
  unit: string;
  genericName: string;
  mainImage: string | null;
  barcode?: string;
  isFeatured: boolean;
  isExpiringSoon: boolean;
  isExpired: boolean;
  isLowStock: boolean;
  profitMargin: number;
}

export interface ProductsResponse {
  products: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasMore: boolean;
  };
}

interface RawApiProduct extends Omit<Product, "mainImage"> {
  mainImage: string | { url: string; thumbUrl?: string; displayUrl?: string } | null;
}

interface RawApiResponse {
  products: RawApiProduct[];
  pagination: ProductsResponse["pagination"];
}

function normalizeProduct(p: RawApiProduct): Product {
  return {
    ...p,
    mainImage: typeof p.mainImage === "object" && p.mainImage ? p.mainImage.url : p.mainImage,
  };
}

const API_BASE = (
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://genflyo-pos-system-backend.vercel.app"
).replace(/\/+$/, "");
const BASE_URL = `${API_BASE}/api/products/all`;

export async function getProducts(params: {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
}): Promise<ProductsResponse> {
  const { search = "", category = "", page = 1, limit = 20 } = params;

  const url = new URL(BASE_URL);
  if (search) url.searchParams.set("search", search);
  if (category) url.searchParams.set("category", category);
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(limit));

  try {
    const res = await fetch(url.toString(), {
      next: { revalidate: 60 },
    });

    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data: RawApiResponse = await res.json();
    return {
      products: data.products.map(normalizeProduct),
      pagination: data.pagination,
    };
  } catch {
    return {
      products: [],
      pagination: { total: 0, page: 1, limit, totalPages: 0, hasMore: false },
    };
  }
}

export async function getCategories(): Promise<string[]> {
  try {
    const url = new URL(BASE_URL);
    url.searchParams.set("limit", "200");
    const res = await fetch(url.toString(), { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const data: RawApiResponse = await res.json();
    return Array.from(new Set(data.products.map((p) => p.category))).filter(Boolean);
  } catch {
    return [];
  }
}
