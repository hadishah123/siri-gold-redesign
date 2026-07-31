"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function HeroBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-4xl bg-linear-to-br from-[#C9A227] via-[#D4AF37] to-[#8B6B00] shadow-2xl"
    >
      {/* Background Blur */}
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-10 p-6 md:flex-row md:items-center md:justify-between md:p-10">
        {/* Left */}
        <div className="max-w-xl">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .3 }}
            className="inline-flex rounded-full bg-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md"
          >
            Trusted Since 1998
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .5 }}
            className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl"
          >
            Invest in Gold.
            <br />
            Wear Luxury.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .7 }}
            className="mt-5 max-w-md text-sm leading-7 text-white/90 sm:text-base"
          >
            Discover premium jewellery collections crafted with elegance,
            trust and timeless beauty.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: .95 }}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-[#8B6B00] shadow-lg"
          >
            Explore Collection

            <ArrowRight size={18} />
          </motion.button>
        </div>

        {/* Right */}
        <motion.div
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
          className="flex justify-center"
        >
          {/* <img
            src="/images/gold-ring.png"
            alt="Gold Ring"
            className="w-64 drop-shadow-2xl sm:w-80"
          /> */}
          {/* <Image src="/images/gold-ring2.png" alt="Gold Ring" className="w-64 drop-shadow-2xl sm:w-80" width={500} height={500} /> */}
          <Image src="/images/bracelet.png" alt="Gold Ring" width={500} height={500} />
        </motion.div>
      </div>
    </motion.section>
  );
}