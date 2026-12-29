import type { Product, GalleryItem } from "./types";

// Shown until the first real products are added in the admin panel (or when Firebase is not configured).
export const SEED_PRODUCTS: Product[] = [
  { id: "TT-001", name: "Pure Cotton Dhoti - White Single Border", category: "Cotton", price: 650, size: "4 x 2 m (9 x 4 muzham)", fabric: "100% Cotton", border: "Single silver zari", color: "#f4efe3", images: [], stock: true, featured: true, desc: "Soft, breathable everyday dhoti with a subtle border. Pre-washed and easy to maintain." },
  { id: "TT-002", name: "Cotton Dhoti - Double Border Maroon", category: "Cotton", price: 780, size: "4.5 x 2 m (10 x 4 muzham)", fabric: "100% Cotton", border: "Maroon double border", color: "#8c2f39", images: [], stock: true, featured: true, desc: "Classic double-border dhoti suited to festivals and daily wear." },
  { id: "TT-003", name: "Silk Dhoti - Gold Zari Border", category: "Silk", price: 2450, size: "4.5 x 2 m (10 x 4 muzham)", fabric: "Art silk with zari", border: "Gold zari, 2 inch", color: "#d9a441", images: [], stock: true, featured: true, desc: "Rich silk dhoti with a gold zari border for weddings and poojas." },
  { id: "TT-004", name: "Wedding Set - Dhoti with Angavastram", category: "Wedding", price: 3200, size: "4.5 x 2 m + 2.5 x 1 m", fabric: "Silk blend", border: "Gold zari, 3 inch", color: "#b5651d", images: [], stock: true, featured: true, desc: "Matching dhoti and angavastram set, ideal for the groom and family." },
  { id: "TT-005", name: "Daily Wear Dhoti - Cream", category: "Daily wear", price: 450, size: "4 x 2 m", fabric: "Cotton blend", border: "Plain thin border", color: "#e8dcc0", images: [], stock: true, desc: "Light and affordable dhoti for everyday use." },
  { id: "TT-006", name: "Cotton Dhoti - Green Border", category: "Cotton", price: 820, size: "4.5 x 2 m", fabric: "100% Cotton", border: "Green with gold line", color: "#2f6b4f", images: [], stock: false, desc: "Premium cotton with a contrast green border. Currently out of stock." },
];

export const SEED_GALLERY: GalleryItem[] = [
  { id: "g1", url: "", caption: "Our weaving unit" },
  { id: "g2", url: "", caption: "Zari border detail" },
  { id: "g3", url: "", caption: "Festival collection" },
  { id: "g4", url: "", caption: "Wedding collection" },
  { id: "g5", url: "", caption: "Cotton range" },
  { id: "g6", url: "", caption: "Showroom" },
];
