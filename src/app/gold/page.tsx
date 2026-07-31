import ProductCard from "@/features/home/ProductCard";
import { products } from "@/data/products";
import BottomNavigation from "@/components/layout/BottomNavigation";
import Header from "@/components/layout/Header";

export default function GoldPage() {
  return (
    <main className="min-h-screen bg-[#F7F5F2] pb-24">
      <Header />

      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            Gold Collection
          </h2>

          <button className="font-semibold text-[#C9A227]">
            View All
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
            />
          ))}
        </div>
      </div>

      <BottomNavigation />
    </main>
  );
}