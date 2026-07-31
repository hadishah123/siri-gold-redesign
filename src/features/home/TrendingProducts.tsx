"use client";

import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function TrendingProducts() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Trending Products
        </h2>

        <button className="font-semibold text-[#C9A227]">
          View All
        </button>
      </div>

      <div
        className="
          grid
          grid-cols-1
          gap-6
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
        "
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}