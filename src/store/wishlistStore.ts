import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistStore = {
  items: number[];
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
  toggle: (id: number) => void;
  isWishlisted: (id: number) => boolean;
};

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      hydrated: false,

      setHydrated: (value) =>
        set({ hydrated: value }),

      toggle: (id) => {
        const items = get().items;

        set({
          items: items.includes(id)
            ? items.filter((item) => item !== id)
            : [...items, id],
        });
      },

      isWishlisted: (id) =>
        get().items.includes(id),
    }),
    {
      name: "wishlist-storage",

      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);