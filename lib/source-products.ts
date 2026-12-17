export type SourcedProduct = {
  id: string;
  name: string;
  team: string;
  category: "men" | "women" | "kids";
  price: number;
  image: string;
  retailer: string;
  url: string;
  season: string;
};

// Curated outbound listings: these are sourced from official club/federation stores,
// not persisted in Supabase and not sold through this site's checkout.
export const sourcedProducts: SourcedProduct[] = [
  {
    id: "bafana-2026-home-men",
    name: "2026 South African Football Home Jersey",
    team: "Bafana Bafana",
    category: "men",
    price: 999,
    image: "https://safashop.net/wp-content/uploads/2026/03/KY2209_21_model-600x600.jpg",
    retailer: "SAFA Official Store",
    url: "https://safashop.net/shop/2026-south-african-football-home-replica-jersey-men/",
    season: "2026",
  },
  {
    id: "bafana-2026-away-men",
    name: "2026 South African Football Away Jersey",
    team: "Bafana Bafana",
    category: "men",
    price: 1599,
    image: "https://safashop.net/wp-content/uploads/2026/03/KY2217_FC_eCom-600x600.webp",
    retailer: "SAFA Official Store",
    url: "https://safashop.net/shop/2026-south-african-football-away-replica-jersey-men/",
    season: "2026",
  },
  {
    id: "bafana-2026-pre-match-home",
    name: "2026 South African Football Home Pre-Match Jersey",
    team: "Bafana Bafana",
    category: "men",
    price: 1099,
    image: "https://safashop.net/wp-content/uploads/2026/03/KM4578_D1_Model_eCom-1000x1000.jpg",
    retailer: "SAFA Official Store",
    url: "https://safashop.net/shop/2026-south-african-football-away-yellow-pre-match-jacket/",
    season: "2026",
  },
  {
    id: "bafana-green-kids-tee",
    name: "Bafana Bafana Green Kids Tee",
    team: "Bafana Bafana",
    category: "kids",
    price: 300,
    image: "https://safashop.net/wp-content/uploads/2026/03/KY2252_21_model-1000x1000.jpg",
    retailer: "SAFA Official Store",
    url: "https://safashop.net/shop/bafana-bafana-green-kids-tee/",
    season: "2026",
  },
  {
    id: "pirates-2026-home",
    name: "Orlando Pirates adidas Home Jersey",
    team: "Orlando Pirates",
    category: "men",
    price: 1399,
    image: "https://piratesshop.co.za/cdn/shop/files/KB1980_F_Model_eCom.jpg?v=1785229279&width=2400",
    retailer: "Orlando Pirates Official Store",
    url: "https://piratesshop.co.za/products/orlando-pirates-adidas-home-jersey-black",
    season: "2026/27",
  },
  {
    id: "pirates-2026-away",
    name: "Orlando Pirates adidas Away Jersey",
    team: "Orlando Pirates",
    category: "men",
    price: 1399,
    image: "https://piratesshop.co.za/cdn/shop/files/KB1978_W_Model_eCom.jpg?v=1785230233&width=2400",
    retailer: "Orlando Pirates Official Store",
    url: "https://piratesshop.co.za/products/orlando-pirates-adidas-away-jersey-linen",
    season: "2026/27",
  },
  {
    id: "pirates-2026-third",
    name: "Orlando Pirates adidas Third Jersey",
    team: "Orlando Pirates",
    category: "men",
    price: 1399,
    image: "https://piratesshop.co.za/cdn/shop/files/KB1982_W_eCom.jpg?v=1792502199&width=1920",
    retailer: "Orlando Pirates Official Store",
    url: "https://piratesshop.co.za/products/orlando-pirates-adidas-third-jersey-white-maroon",
    season: "2026/27",
  },
];
