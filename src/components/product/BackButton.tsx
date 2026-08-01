"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      aria-label="Go back"
      className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        bg-white/90
        text-gray-900
        shadow-lg
        backdrop-blur-md
        transition-all
        duration-300
        hover:scale-105
        hover:bg-white
      "
    >
      <ArrowLeft size={20} />
    </button>
  );
}