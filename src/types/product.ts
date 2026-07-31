export interface Product {
  id: number;
  name: string;
  category: "gold" | "silver" | "jewellery";
  price: number;
  image: string;
  rating: number;
  isNew?: boolean;
}