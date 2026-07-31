"use client";

import Header from "@/components/layout/Header";
import BottomNavigation from "@/components/layout/BottomNavigation";
import Container from "@/components/layout/Container";

import { products } from "@/data/products";
import ProductCard from "@/features/home/ProductCard";
import { useWishlist } from "@/hooks/useWishlist";

export default function WishlistPage() {
  const { items } = useWishlist();

  const wishlistProducts = products.filter((product) =>
    items.includes(product.id)
  );

  return (
    <main className="min-h-screen bg-[#F7F5F2]">
      <Header />

      <Container className="py-8 pb-28">
        <h1 className="mb-8 text-3xl font-bold">
          Wishlist
        </h1>

        {wishlistProducts.length === 0 ? (
          <div className="flex h-[60vh] items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold">
                Your Wishlist is Empty
              </h2>

              <p className="mt-3 text-gray-500">
                Save your favourite jewellery here.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
            {wishlistProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </Container>

      <BottomNavigation />
    </main>
  );
}