"use client";

import { banners } from "@/data/banners";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const banner = banners[current];

  return (
    <motion.section
      key={banner.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative h-64 overflow-hidden rounded-[30px]"
    >
      {/* <img
        src={banner.image}
        alt={banner.title}
        className="absolute inset-0 h-full w-full object-cover"
      /> */}
      <Image src={banner.image} alt={banner.title} fill className="object-cover" />

      <div className="absolute inset-0 bg-linear-to-r from-black/70 to-transparent" />

      <div className="relative flex h-full flex-col justify-end p-6 text-white">
        <h2 className="text-3xl font-bold">
          {banner.title}
        </h2>

        <p className="mt-2 text-white/90">
          {banner.subtitle}
        </p>

        <button className="mt-5 flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-black">
          Shop Now

          <ChevronRight size={18} />
        </button>
      </div>
    </motion.section>
  );
}