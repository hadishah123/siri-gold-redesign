"use client";

import { banners } from "@/data/banners";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const router = useRouter();

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? banners.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="relative h-70 overflow-hidden rounded-4xl sm:h-87.5 md:h-112.5 lg:h-130">
      {/* Images */}
      {banners.map((banner, index) => (
        <motion.div
          key={banner.id}
          className="absolute inset-0"
          initial={false}
          animate={{
            opacity: current === index ? 1 : 0,
            scale: current === index ? 1 : 1.05,
          }}
          transition={{
            duration: 0.8,
            ease: "easeInOut",
          }}
        >
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            priority={index === 0}
            className="object-cover"
          />

          <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent" />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 flex h-full items-center px-6 sm:px-10 lg:px-16">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl text-white"
        >
          <p className="mb-3 inline-block rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur">
            ✨ Premium Jewellery Collection
          </p>

          <h2 className="text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {banners[current].title}
          </h2>

          <p className="mt-4 text-base text-white/90 sm:text-lg">
            {banners[current].subtitle}
          </p>

          <button
            onClick={() => router.push("/gold")}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-400"
          >
            Shop Now
            <ChevronRight size={20} />
          </button>
        </motion.div>
      </div>

      {/* Previous */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur transition-all hover:bg-white hover:text-black"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Next */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white backdrop-blur transition-all hover:bg-white hover:text-black"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-300 ${
              current === index
                ? "h-3 w-8 rounded-full bg-yellow-400"
                : "h-3 w-3 rounded-full bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}