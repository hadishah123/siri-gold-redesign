"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";
import { Product } from "@/types/product";
import { toast } from "react-hot-toast";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();
  const { toggle, isWishlisted, hydrated } = useWishlist();

  const liked = hydrated ? isWishlisted(product.id) : false;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative">
        <Link href={`/product/${product.id}`}>
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition duration-500 hover:scale-105"
            />
          </div>
        </Link>

        {/* Wishlist */}
        <button
          onClick={() => {
            toggle(product.id);

            toast.success(
              liked ? "Removed from Wishlist" : "Added to Wishlist",
            );
          }}
          className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-lg"
        >
          <Heart
            size={18}
            className={liked ? "fill-red-500 text-red-500" : "text-gray-600"}
          />
        </button>

        {/* New Badge */}
        {product.isNew && (
          <span className="absolute left-3 top-3 rounded-full bg-green-500 px-3 py-1 text-xs font-semibold text-white">
            NEW
          </span>
        )}
      </div>

      {/* Content */}
      <div className="space-y-3 p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="line-clamp-2 text-lg font-semibold hover:text-[#C9A227]">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star size={16} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{product.rating}</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-[#C9A227]">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <button
  onClick={() => {
    addToCart(product.id);

    toast.success("Added to Cart");
  }}
  className="rounded-xl bg-[#C9A227] p-3 text-white transition hover:bg-[#b8941d]"
>
  <ShoppingCart size={18} />
</button>
        </div>
      </div>
    </motion.div>
  );
}
