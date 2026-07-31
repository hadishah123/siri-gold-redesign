"use client";

import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function TrendingProducts() {
  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold sm:text-2xl">
          Trending Products
        </h2>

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

      {/* Products Grid */}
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