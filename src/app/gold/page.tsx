import ProductCard from "@/features/home/ProductCard";
import { products } from "@/data/products";
import BottomNavigation from "@/components/layout/BottomNavigation";
import Header from "@/components/layout/Header";

export default function GoldPage() {
  return (
    <main className="min-h-screen bg-[#F7F5F2] pb-24">
      <Header />

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
        {/* Header */}
        <div className="mb-5 flex items-center justify-between sm:mb-6">
          <h1 className="text-xl font-bold sm:text-2xl">
            Gold Collection
          </h1>

          <button
            className="
              text-sm
              font-semibold
              text-[#C9A227]
              transition
              hover:text-[#b8941d]
              sm:text-base
            "
          >
            View All
          </button>
        </div>

        {/* Products */}
        <div
          className="
            grid
            grid-cols-2
            gap-3
            sm:grid-cols-2
            sm:gap-5
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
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