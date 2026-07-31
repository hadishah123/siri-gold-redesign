import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function NewArrivals() {
  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          New Arrivals
        </h2>

        <button className="text-[#C9A227] font-semibold">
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
    </section>
  );
}