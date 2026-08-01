"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function OfferSection() {
  const router = useRouter();

  return (
    <section className="relative overflow-hidden rounded-4xl bg-linear-to-br from-yellow-500 via-amber-500 to-yellow-700">
      {/* Background Blur */}
      <div className="absolute -top-20 -left-16 h-56 w-56 rounded-full bg-yellow-300/20 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="relative flex flex-col items-center gap-10 px-6 py-10 md:flex-row md:justify-between md:px-12">
        {/* Left Content */}
        <div className="max-w-xl text-center md:text-left">
          <span className="inline-flex rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
            ✨ Limited Time Offer
          </span>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-6xl">
            Flat <span className="text-yellow-100">15% OFF</span>
          </h2>

          <p className="mt-5 text-lg text-yellow-50">
            Save more on premium gold jewellery. Enjoy an exclusive
            discount on making charges for selected collections.
          </p>
          <button className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 font-semibold text-amber-700 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl" onClick={() => router.push("/gold")}>
            Explore Collection
            <ArrowRight size={20} />
          </button>
        </div>

        {/* Right Image */}
        <div className="relative w-full max-w-xs md:max-w-md lg:max-w-lg">
          <div className="absolute inset-0 rounded-full bg-yellow-200/30 blur-3xl" />

          <Image
            src="/images/gold-ring2.png"
            alt="Gold Jewellery Offer"
            width={700}
            height={700}
            priority
            className="relative h-auto w-full object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}