"use client";

import Header from "@/components/layout/Header";
import BottomNavigation from "@/components/layout/BottomNavigation";
import Container from "@/components/layout/Container";

import Image from "next/image";

import { products } from "@/data/products";
import { useCart } from "@/hooks/useCart";

export default function CartPage() {
  const {
    items,
    increase,
    decrease,
    removeFromCart,
  } = useCart();

  const cartProducts = items.map((item) => ({
    ...products.find((p) => p.id === item.id)!,
    quantity: item.quantity,
  }));

  const subtotal = cartProducts.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const gst = subtotal * 0.03;
  const making = subtotal * 0.02;

  return (
    <main className="min-h-screen bg-[#F7F5F2] pb-24">
      <Header />

      <Container className="py-8 pb-28">
        <h1 className="mb-8 text-3xl font-bold">
          Shopping Cart
        </h1>

        {cartProducts.length === 0 ? (
          <div className="flex h-[60vh] items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold">
                Cart is Empty
              </h2>

              <p className="mt-3 text-gray-500">
                Add some jewellery to your cart.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
            {/* Products */}
            <div className="space-y-5">
              {cartProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-5 rounded-3xl bg-white p-5 shadow"
                >
                  <div className="relative h-28 w-28 overflow-hidden rounded-2xl">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <h2 className="text-lg font-bold">
                      {item.name}
                    </h2>

                    <p className="mt-2 text-xl font-bold text-[#C9A227]">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    <div className="mt-auto flex items-center gap-3">
                      <button
                        onClick={() => decrease(item.id)}
                        className="h-9 w-9 rounded-full bg-gray-200"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increase(item.id)}
                        className="h-9 w-9 rounded-full bg-[#C9A227] text-white"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto text-red-500"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="h-fit rounded-3xl bg-white p-8 shadow">
              <h2 className="text-2xl font-bold">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between">
                  <span>Making Charges</span>
                  <span>₹{making.toFixed(0)}</span>
                </div>

                <div className="flex justify-between">
                  <span>GST</span>
                  <span>₹{gst.toFixed(0)}</span>
                </div>

                <hr />

                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>
                    ₹{(subtotal + gst + making).toLocaleString("en-IN")}
                  </span>
                </div>

                <button className="mt-6 w-full rounded-2xl bg-[#C9A227] py-4 font-semibold text-white transition hover:bg-[#b89318]">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </Container>

      <BottomNavigation />
    </main>
  );
}