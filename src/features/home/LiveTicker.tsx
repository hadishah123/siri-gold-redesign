"use client";

import { useEffect, useState } from "react";

interface GoldRate {
  gram: number;
  tola: number;
  updatedAt: string;
  currency: string;
}

export default function LiveTicker() {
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

  const ticker = gold
    ? `🟡 Gold ${gold.currency}${gold.gram.toFixed(2)}/g • 🟡 Tola ${gold.currency}${gold.tola.toFixed(2)} • 🔄 Updated ${gold.updatedAt}`
    : "Loading Gold Rate...";

  return (
    <div className="overflow-hidden rounded-xl bg-black py-3 text-white">
      <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite]">
        {ticker} &nbsp;&nbsp;&nbsp; {ticker} &nbsp;&nbsp;&nbsp; {ticker}
      </div>
    </div>
  );
}