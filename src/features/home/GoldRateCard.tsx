"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

interface GoldRate {
  gram: number;
  tola: number;
  currency: string;
  updatedAt: string;
}

export default function GoldRateCard() {
  const [gold, setGold] = useState<GoldRate | null>(null);

  useEffect(() => {
    const fetchRate = async () => {
      const res = await fetch("/api/gold-rate");
      const data = await res.json();
      setGold(data);
    };

    fetchRate();

    const interval = setInterval(fetchRate, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden rounded-3xl border border-yellow-100 bg-white p-5 shadow-lg"
    >
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-yellow-600">
            Live Gold Rate
          </span>

          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            {gold
              ? `${gold.currency}${gold.gram.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}`
              : "--"}
            <span className="ml-1 text-sm font-medium text-gray-500">
              /g
            </span>
          </h2>
        </div>

        <div className="rounded-2xl bg-yellow-100 p-3">
          <TrendingUp className="h-6 w-6 text-yellow-700" />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-2xl bg-linear-to-r from-yellow-50 to-amber-50 px-4 py-3">
        <div>
          <p className="text-xs text-gray-500">1 Tola</p>
          <p className="text-lg font-semibold sm:text-xl">
            {gold
              ? `${gold.currency}${gold.tola.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}`
              : "--"}
          </p>
        </div>

        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          LIVE
        </span>
      </div>

      <p className="mt-3 text-xs text-gray-400">
        Updated {gold?.updatedAt ?? "..."}
      </p>
    </motion.div>
  );
}