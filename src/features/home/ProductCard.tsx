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
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="
        overflow-hidden
        rounded-2xl
        bg-white
        shadow-md
        transition
        hover:shadow-xl
        sm:rounded-3xl
      "
    >
      {/* Product Image */}
      <div className="relative">
        <Link href={`/product/${product.id}`}>
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="
                object-cover
                transition
                duration-500
                hover:scale-105
              "
            />
          </div>
        </Link>

        {/* Wishlist Button */}
        <button
          onClick={() => {
            toggle(product.id);

            toast.success(
              liked
                ? "Removed from Wishlist"
                : "Added to Wishlist"
            );
          }}
          className="
            absolute
            right-2
            top-2
            rounded-full
            bg-white
            p-2
            shadow-lg
            sm:right-3
            sm:top-3
          "
        >
          <Heart
            size={18}
            className={
              liked
                ? "fill-red-500 text-red-500"
                : "text-gray-600"
            }
          />
        </button>

        {/* New Badge */}
        {product.isNew && (
          <span
            className="
              absolute
              left-2
              top-2
              rounded-full
              bg-green-500
              px-2
              py-1
              text-[10px]
              font-semibold
              text-white
              sm:left-3
              sm:top-3
              sm:px-3
              sm:text-xs
            "
          >
            NEW
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-2 p-3 sm:space-y-3 sm:p-4">
        <Link href={`/product/${product.id}`}>
          <h3
            className="
              line-clamp-2
              text-sm
              font-semibold
              hover:text-[#C9A227]
              sm:text-lg
            "
          >
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star
            size={14}
            className="fill-yellow-400 text-yellow-400 sm:h-4 sm:w-4"
          />

          <span className="text-xs font-medium sm:text-sm">
            {product.rating}
          </span>
        </div>

        {/* Price + Cart */}
        <div className="flex items-center justify-between">
          <span
            className="
              text-base
              font-bold
              text-[#C9A227]
              sm:text-xl
            "
          >
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <button
            onClick={() => {
              addToCart(product.id);
              toast.success("Added to Cart");
            }}
            className="
              rounded-xl
              bg-[#C9A227]
              p-2
              text-white
              transition
              hover:bg-[#b8941d]
              sm:p-3
            "
          >
            <ShoppingCart size={16} className="sm:h-4.5 sm:w-4.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}