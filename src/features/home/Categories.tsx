"use client";

import { Gem, Gift, Coins, Diamond } from "lucide-react";

const categories = [
  {
    title: "Gold",
    icon: Gem,
  },
  {
    title: "Coins",
    icon: Coins,
  },
  {
    title: "Diamond",
    icon: Diamond,
  },
  {
    title: "Gifts",
    icon: Gift,
  },
];

export default function Categories() {
  return (
    <section>
      <h2 className="mb-5 text-xl font-bold">
        Categories
      </h2>

      <div className="grid grid-cols-4 gap-4">
        {categories.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="cursor-pointer rounded-3xl bg-white p-5 text-center shadow-md transition hover:-translate-y-1"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100">
                <Icon className="text-yellow-700" />
              </div>

              <p className="mt-3 text-sm font-semibold">
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}