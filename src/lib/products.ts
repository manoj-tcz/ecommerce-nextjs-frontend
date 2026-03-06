export type Product = {
  id: string;
  name: string;
  price: number;
  category: "men" | "women" | "kids" | "accessories";
  image: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  onSale?: boolean;
};

export const products: Product[] = [
  {
    id: "p-101",
    name: "Urban Runner Sneakers",
    price: 79,
    category: "men",
    image: "/images/products/sneakers.svg",
    isBestSeller: true,
  },
  {
    id: "p-102",
    name: "Classic Oversized Hoodie",
    price: 49,
    category: "women",
    image: "/images/products/hoodie.svg",
    isNew: true,
  },
  {
    id: "p-103",
    name: "Minimal Leather Wallet",
    price: 35,
    category: "accessories",
    image: "/images/products/wallet.svg",
    onSale: true,
  },
  {
    id: "p-104",
    name: "Kids Playtime Set",
    price: 29,
    category: "kids",
    image: "/images/products/kids-set.svg",
    isNew: true,
  },
  {
    id: "p-105",
    name: "Premium Travel Backpack",
    price: 89,
    category: "accessories",
    image: "/images/products/backpack.svg",
    isBestSeller: true,
  },
  {
    id: "p-106",
    name: "Relaxed Fit Denim",
    price: 59,
    category: "men",
    image: "/images/products/denim.svg",
    onSale: true,
  },
  {
    id: "p-107",
    name: "Soft Knit Top",
    price: 39,
    category: "women",
    image: "/images/products/knit-top.svg",
    isBestSeller: true,
  },
  {
    id: "p-108",
    name: "All-Day Slides",
    price: 25,
    category: "kids",
    image: "/images/products/slides.svg",
    onSale: true,
  },
];
