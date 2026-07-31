"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export default function GoldRateCard() {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-[28px] bg-white p-6 shadow-lg"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Today&apos;s Gold Rate</p>

          <h2 className="mt-2 text-3xl font-bold">
            ₹9,845
            <span className="ml-2 text-lg font-medium text-gray-500">
              / gram
            </span>
          </h2>
        </div>

        <div className="rounded-full bg-green-100 p-4">
          <TrendingUp className="text-green-600" />
        </div>
      </div>

      <p className="mt-4 text-sm text-green-600">
        ▲ +1.28% from yesterday
      </p>
    </motion.div>
  );
}