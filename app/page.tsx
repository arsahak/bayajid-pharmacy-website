import { getProducts, getCategories } from "@/app/actions/products";
import { PharmacyPage } from "@/component/pharmacy/PharmacyPage";

interface SearchParams {
  search?: string;
  category?: string;
  page?: string;
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const search = params.search ?? "";
  const category = params.category ?? "";
  const page = Number(params.page) || 1;

  const [data, categories] = await Promise.all([
    getProducts({ search, category, page, limit: 20 }),
    getCategories(),
  ]);

  return (
    <PharmacyPage
      initialData={data}
      categories={categories}
      initialSearch={search}
      initialCategory={category}
      initialPage={page}
    />
  );
}
