export type Category = "All" | "Fashion" | "Books" | "Toys" | "Electronics";
export type Gender = "All" | "Men" | "Women" | "Kids";
export type Pricing = "All" | "0-50" | "50-100" | "100-200" | "Over 200";
export type SortKey = "Newest" | "Price: High-Low" | "Price: Low-High" | "Discounted";

export type StockStatus = "InStock" | "Out of Stock";

export type Product = {
  id: number;
  title: string;
  price: number;
  old: number;
  category: Exclude<Category, "All">;
  gender: Exclude<Gender, "All">;
  color: string;
  art: string;
  rating: number;
  related?: boolean;
  /** KCSI list subtitle (lowercase tags concatenated) */
  tags: string;
  date: string;
  dateValue: number;
  stock: StockStatus;
  image: string;
};

export const PRODUCTS: Product[] = [
  { id: 1, title: "Cute Soft Teddybear", price: 285, old: 345, category: "Toys", gender: "Kids", color: "#FFC107", art: "teddy", rating: 4, tags: "toys", date: "Fri, Dec 4 2026", dateValue: Date.parse("2026-12-04"), stock: "InStock", image: "/images/products/bproduct-11.jpg" },
  { id: 2, title: "MacBook Air Pro", price: 650, old: 900, category: "Electronics", gender: "Men", color: "#1890FF", art: "laptop", rating: 5, related: true, tags: "fashionelectronics", date: "Thu, Dec 3 2026", dateValue: Date.parse("2026-12-03"), stock: "Out of Stock", image: "/images/products/bproduct-5.jpg" },
  { id: 3, title: "Gaming Console", price: 25, old: 31, category: "Electronics", gender: "Men", color: "#000000", art: "console", rating: 4, related: true, tags: "electronics", date: "Thu, Dec 3 2026", dateValue: Date.parse("2026-12-03"), stock: "InStock", image: "/images/products/bproduct-6.jpg" },
  { id: 4, title: "Boat Headphone", price: 50, old: 65, category: "Electronics", gender: "Men", color: "#1890FF", art: "headphones", rating: 4, related: true, tags: "electronics", date: "Tue, Dec 1 2026", dateValue: Date.parse("2026-12-01"), stock: "InStock", image: "/images/products/bproduct-4.jpg" },
  { id: 5, title: "Toy Dino for Fun", price: 210, old: 250, category: "Toys", gender: "Kids", color: "#94D82D", art: "dino", rating: 5, tags: "toys", date: "Sun, Nov 29 2026", dateValue: Date.parse("2026-11-29"), stock: "InStock", image: "/images/products/bproduct-10.jpg" },
  { id: 6, title: "Red Valvet Dress", price: 150, old: 200, category: "Fashion", gender: "Women", color: "#FF4842", art: "dress", rating: 4, tags: "fashion", date: "Sun, Nov 29 2026", dateValue: Date.parse("2026-11-29"), stock: "InStock", image: "/images/products/bproduct-7.jpg" },
  { id: 7, title: "Shoes for Girls", price: 300, old: 380, category: "Fashion", gender: "Women", color: "#FF4842", art: "shoes", rating: 4, tags: "fashiontoys", date: "Sat, Nov 28 2026", dateValue: Date.parse("2026-11-28"), stock: "InStock", image: "/images/products/bproduct-8.jpg" },
  { id: 8, title: "Short & Sweet Purse", price: 175, old: 200, category: "Fashion", gender: "Women", color: "#FFC0CB", art: "purse", rating: 5, tags: "fashion", date: "Fri, Nov 27 2026", dateValue: Date.parse("2026-11-27"), stock: "InStock", image: "/images/products/bproduct-9.jpg" },
  { id: 9, title: "The Psychology of Money", price: 125, old: 137, category: "Books", gender: "Men", color: "#000000", art: "psych", rating: 4, tags: "fashionbooks", date: "Fri, Nov 27 2026", dateValue: Date.parse("2026-11-27"), stock: "InStock", image: "/images/products/bproduct-3.jpg" },
  { id: 10, title: "How Innovation Works", price: 275, old: 350, category: "Books", gender: "Men", color: "#00AB55", art: "innovation", rating: 4, tags: "books", date: "Fri, Nov 27 2026", dateValue: Date.parse("2026-11-27"), stock: "InStock", image: "/images/products/bproduct-1.jpg" },
  { id: 11, title: "Little Angel Toy", price: 5, old: 10, category: "Toys", gender: "Kids", color: "#FFC0CB", art: "angel", rating: 5, tags: "toys", date: "Thu, Nov 26 2026", dateValue: Date.parse("2026-11-26"), stock: "InStock", image: "/images/products/bproduct-12.jpg" },
  { id: 12, title: "Psalms Book for Growth", price: 89, old: 99, category: "Books", gender: "Women", color: "#FFC107", art: "psalms", rating: 4, related: true, tags: "books", date: "Wed, Nov 25 2026", dateValue: Date.parse("2026-11-25"), stock: "Out of Stock", image: "/images/products/bproduct-2.jpg" },
];

export const SWATCHES = ["#1890FF", "#94D82D", "#FF4842", "#FFC107", "#00AB55", "#000000", "#FFC0CB"];

export function inPrice(price: number, band: Pricing) {
  if (band === "0-50") return price <= 50;
  if (band === "50-100") return price > 50 && price <= 100;
  if (band === "100-200") return price > 100 && price <= 200;
  if (band === "Over 200") return price > 200;
  return true;
}

export function getProduct(id: number) {
  return PRODUCTS.find((item) => item.id === id);
}

export function galleryFor(product: Product) {
  const rest = PRODUCTS.map((item) => item.art).filter((art) => art !== product.art);
  return [product.art, ...rest.slice(0, 6)];
}

export function colorChoices(product: Product) {
  return [product.color, ...SWATCHES.filter((swatch) => swatch !== product.color)].slice(0, 5);
}
