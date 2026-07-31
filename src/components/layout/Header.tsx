"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Heart,
  Menu,
  ShoppingBag,
  X,
  Home,
  Gem,
  User,
  Settings,
} from "lucide-react";

import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";

export default function Header() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const { items: wishlist } = useWishlist();
  const { items: cart } = useCart();

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const menus = [
    {
      title: "Home",
      href: "/home",
      icon: Home,
    },
    {
      title: "Gold",
      href: "/gold",
      icon: Gem,
    },
    {
      title: "Wishlist",
      href: "/wishlist",
      icon: Heart,
    },
    {
      title: "Cart",
      href: "/cart",
      icon: ShoppingBag,
    },
    {
      title: "Profile",
      href: "/profile",
      icon: User,
    },
    {
      title: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">

          {/* Left */}
          <div className="flex items-center gap-3">

            <button
              onClick={() => setOpen(true)}
              className="rounded-xl p-2 hover:bg-gray-100 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <Link href="/home">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#C9A227]">
                  Welcome
                </p>

                <h1 className="text-xl font-bold hover:text-[#C9A227]">
                  Siri Gold
                </h1>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {menus.slice(0, 4).map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className={`font-medium transition ${
                  pathname === item.href
                    ? "text-[#C9A227]"
                    : "text-gray-600 hover:text-[#C9A227]"
                }`}
              >
                {item.title}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">

            <Link
              href="/notifications"
              className="rounded-2xl bg-white p-3 shadow"
            >
              <Bell size={20} />
            </Link>

            <Link
              href="/wishlist"
              className="relative rounded-2xl bg-white p-3 shadow"
            >
              <Heart size={20} />

              {wishlist.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="relative rounded-2xl bg-white p-3 shadow"
            >
              <ShoppingBag size={20} />

              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#C9A227] text-xs text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/profile"
              className="hidden h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 font-bold text-white shadow lg:flex"
            >
              SG
            </Link>

          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>

        {open && (
          <>
            {/* Overlay */}
            <motion.div
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40"
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.3 }}
              className="fixed left-0 top-0 z-50 h-full w-72 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b p-5">

                <div>

                  <h2 className="text-xl font-bold">
                    Siri Gold
                  </h2>

                  <p className="text-sm text-gray-500">
                    Premium Jewellery
                  </p>

                </div>

                <button
                  onClick={() => setOpen(false)}
                >
                  <X />
                </button>

              </div>

              <div className="mt-5 flex flex-col">

                {menus.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-4 px-6 py-4 transition ${
                        pathname === item.href
                          ? "bg-[#FFF8E6] text-[#C9A227]"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      <Icon size={22} />

                      {item.title}
                    </Link>
                  );
                })}

              </div>
            </motion.div>
          </>
        )}

      </AnimatePresence>
    </>
  );
}