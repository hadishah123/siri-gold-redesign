import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartItem = {
  id: number;
  quantity: number;
};

type CartStore = {
  items: CartItem[];

  addToCart: (id: number) => void;

  removeFromCart: (id: number) => void;

  increase: (id: number) => void;

  decrease: (id: number) => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (id) => {
        const exists = get().items.find((i) => i.id === id);

        if (exists) {
          set({
            items: get().items.map((i) =>
              i.id === id
                ? {
                    ...i,
                    quantity: i.quantity + 1,
                  }
                : i
            ),
          });
        } else {
          set({
            items: [
              ...get().items,
              {
                id,
                quantity: 1,
              },
            ],
          });
        }
      },

      removeFromCart: (id) => {
        set({
          items: get().items.filter((i) => i.id !== id),
        });
      },

      increase: (id) => {
        set({
          items: get().items.map((i) =>
            i.id === id
              ? {
                  ...i,
                  quantity: i.quantity + 1,
                }
              : i
          ),
        });
      },

      decrease: (id) => {
        set({
          items: get()
            .items.map((i) =>
              i.id === id
                ? {
                    ...i,
                    quantity: i.quantity - 1,
                  }
                : i
            )
            .filter((i) => i.quantity > 0),
        });
      },
    }),
    {
      name: "cart-storage",
    }
  )
);