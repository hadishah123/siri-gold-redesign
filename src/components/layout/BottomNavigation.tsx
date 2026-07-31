"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Gem,
  Heart,
  User,
} from "lucide-react";

const menus = [
  {
    title: "Home",
    icon: Home,
    href: "/home",
  },
  {
    title: "Gold",
    icon: Gem,
    href: "/gold",
  },
  {
    title: "Wishlist",
    icon: Heart,
    href: "/wishlist",
  },
  {
    title: "Profile",
    icon: User,
    href: "/profile",
  },
];

export default function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav
      className="
      fixed
      bottom-4
      left-1/2
      z-50
      flex
      w-[92%]
      max-w-md
      -translate-x-1/2
      justify-around
      rounded-3xl
      bg-white/90
      p-4
      shadow-2xl
      backdrop-blur-xl
      lg:hidden"
    >
      {menus.map((item) => {
        const Icon = item.icon;

        const active = pathname === item.href;

        return (
          <Link
            key={item.title}
            href={item.href}
            className={`flex flex-col items-center gap-1 ${
              active
                ? "text-[#C9A227]"
                : "text-gray-500"
            }`}
          >
            <Icon size={22} />

            <span className="text-xs">
              {item.title}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}