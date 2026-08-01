"use client";

import { Heart, ShoppingCart } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { toast } from "react-hot-toast";

type Props = {
  product: Product;
};

export default function ProductActions({
  product,
}: Props) {
  const { addToCart } = useCart();

  const {
    toggle,
    isWishlisted,
    hydrated,
  } = useWishlist();

  const liked = hydrated
    ? isWishlisted(product.id)
    : false;

  return (
    <div className="flex gap-3">
      <button
        onClick={() => {
          addToCart(product.id);

          toast.success("Added to Cart");
        }}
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
        onClick={() => {
          toggle(product.id);

          toast.success(
            liked
              ? "Removed from Wishlist"
              : "Added to Wishlist"
          );
        }}
        className={`
          rounded-xl
          border
          p-3
          transition
          ${
            liked
              ? "border-red-500 bg-red-50"
              : "border-gray-200 hover:bg-gray-100"
          }
        `}
      >
        <Heart
          size={22}
          className={
            liked
              ? "fill-red-500 text-red-500"
              : "text-gray-600"
          }
        />
      </button>
    </div>
  );
}