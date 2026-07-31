import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "22K Gold Ring",
    category: "gold",
    price: 35500,
    image: "/images/ring.png",
    rating: 4.8,
    isNew: true,
  },
  {
    id: 2,
    name: "Wedding Necklace",
    category: "gold",
    price: 128000,
    image: "/images/necklace.png",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Silver Coin",
    category: "silver",
    price: 5800,
    image: "/images/silver-coin.png",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Diamond Bracelet",
    category: "jewellery",
    price: 74000,
    image: "/images/bracelet.png",
    rating: 4.9,
    isNew: true,
  },
];