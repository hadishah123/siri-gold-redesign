import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, ShoppingCart, Star } from "lucide-react";

import Header from "@/components/layout/Header";
import BottomNavigation from "@/components/layout/BottomNavigation";
import { products } from "@/data/products";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F7F5F2] pb-24">
      <Header />

      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Product Layout */}
        <section className="grid gap-8 rounded-3xl bg-white p-5 shadow-md sm:p-8 lg:grid-cols-2">

          {/* Image */}
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>


          {/* Details */}
          <div className="flex flex-col justify-center space-y-5">

            <h1 className="text-2xl font-bold sm:text-4xl">
              {product.name}
            </h1>


            {/* Rating */}
            <div className="flex items-center gap-2">
              <Star
                size={20}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="font-medium">
                {product.rating}
              </span>
            </div>


            {/* Price */}
            <p className="text-3xl font-bold text-[#C9A227]">
              ₹{product.price.toLocaleString("en-IN")}
            </p>


            {/* Description */}
            <p className="leading-relaxed text-gray-600">
              Premium quality jewellery crafted with elegance.
              Perfect for weddings, celebrations and everyday
              luxury.
            </p>


            {/* Actions */}
            <div className="flex gap-3">

              <button
                className="
                  flex
                  flex-1
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[#C9A227]
                  py-3
                  font-semibold
                  text-white
                  transition
                  hover:bg-[#b8941d]
                "
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>


              <button
                className="
                  rounded-xl
                  border
                  border-gray-200
                  p-3
                  transition
                  hover:bg-gray-100
                "
              >
                <Heart size={22} />
              </button>

            </div>


            {/* Product Info */}
            <div className="space-y-2 rounded-2xl bg-[#F7F5F2] p-4">
              <p>
                <span className="font-semibold">
                  Category:
                </span>{" "}
                Gold Jewellery
              </p>

              <p>
                <span className="font-semibold">
                  Purity:
                </span>{" "}
                22K Gold
              </p>

              <p>
                <span className="font-semibold">
                  Delivery:
                </span>{" "}
                Free Delivery
              </p>
            </div>

          </div>

        </section>
      </div>

      <BottomNavigation />
    </main>
  );
}