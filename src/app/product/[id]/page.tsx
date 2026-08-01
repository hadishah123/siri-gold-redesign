import Image from "next/image";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";

import Header from "@/components/layout/Header";
import BottomNavigation from "@/components/layout/BottomNavigation";
import ProductActions from "@/components/product/ProductActions";
import BackButton from "@/components/product/BackButton";
import { products } from "@/data/products";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({
  params,
}: Props) {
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
        <section className="grid gap-8 rounded-3xl bg-white p-5 shadow-md sm:p-8 lg:grid-cols-2">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            {/* Back Button */}
            <div className="absolute left-4 top-4 z-20">
              <BackButton />
            </div>

            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover transition duration-500 hover:scale-105"
              priority
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center space-y-6">
            <h1 className="text-3xl font-bold sm:text-4xl">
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
              ₹
              {product.price.toLocaleString("en-IN")}
            </p>

            {/* Description */}
            <p className="leading-7 text-gray-600">
              Premium quality jewellery crafted with
              elegance. Perfect for weddings,
              celebrations and everyday luxury.
            </p>

            {/* Buttons */}
            <ProductActions product={product} />

            {/* Product Information */}
            <div className="rounded-2xl bg-[#F7F5F2] p-5">
              <h3 className="mb-4 text-lg font-semibold">
                Product Details
              </h3>

              <div className="space-y-3 text-sm sm:text-base">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-500">
                    Category
                  </span>

                  <span>Gold Jewellery</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-medium text-gray-500">
                    Purity
                  </span>

                  <span>22K Gold</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-medium text-gray-500">
                    Delivery
                  </span>

                  <span>Free Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <BottomNavigation />
    </main>
  );
}