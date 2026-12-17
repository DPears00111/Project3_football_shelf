"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Jersey } from "@/lib/catalog";
import { createClient } from "@/lib/supabase/client";

export function ProductGrid({ products }: { products: Jersey[] }) {
  const [message, setMessage] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [league, setLeague] = useState("all");
  const [shirtSide, setShirtSide] = useState<"home" | "away">("home");
  const [sort, setSort] = useState("featured");
  const leagues = useMemo(() => [...new Set(products.map((item) => item.team?.league?.league_name).filter(Boolean))] as string[], [products]);
  const visibleProducts = useMemo(() => products
    .filter((item) => `${item.jersey_name} ${item.team?.team_name ?? ""}`.toLowerCase().includes(query.toLowerCase()))
    .filter((item) => league === "all" || item.team?.league?.league_name === league)
    .sort((a, b) => sort === "price-low" ? Number(a.price) - Number(b.price) : sort === "price-high" ? Number(b.price) - Number(a.price) : a.jersey_id - b.jersey_id), [products, query, league, sort]);

  async function addToBag(product: Jersey) {
    setMessage(""); setBusyId(product.jersey_id);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      window.location.assign(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    const { data: existing } = await supabase.from("cart_items").select("quantity").eq("user_id", user.id).eq("jersey_id", product.jersey_id).maybeSingle();
    const { error } = await supabase.from("cart_items").upsert({ user_id: user.id, jersey_id: product.jersey_id, quantity: (existing?.quantity ?? 0) + 1 }, { onConflict: "user_id,jersey_id" });
    setMessage(error ? "Could not add this shirt. Please try again." : `${product.jersey_name} added to your bag.`);
    setBusyId(null);
  }

  if (!products.length) return <div className="empty-products"><span className="eyebrow">The shelf is waiting</span><p>Add your Supabase project keys and run the SQL setup to load the collection.</p><Link href="/">Back home</Link></div>;
  return <>
    {message && <p className="sr-status" role="status">{message}</p>}
    <div className="catalog-filters"><input type="search" aria-label="Search shirts" placeholder="Search clubs or shirts" value={query} onChange={(event) => setQuery(event.target.value)} /><select aria-label="Filter by league" value={league} onChange={(event) => setLeague(event.target.value)}><option value="all">All leagues</option>{leagues.map((name) => <option key={name}>{name}</option>)}</select><select aria-label="Choose home or away shirt" value={shirtSide} onChange={(event) => setShirtSide(event.target.value as "home" | "away")}><option value="home">Home shirts</option><option value="away">Away shirts</option></select><select aria-label="Sort shirts" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></div>
    {!visibleProducts.length ? <div className="empty-products"><p>No shirts match that search. Try another club or league.</p></div> : <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.jersey_id}>
      <Link href={`/jerseys/${product.jersey_id}`} className="product-image-wrap">
        {(shirtSide === "away" ? product.img_url_away || product.img_url_home : product.img_url_home) ? <img className="product-image" src={(shirtSide === "away" ? product.img_url_away || product.img_url_home : product.img_url_home) ?? ""} alt={`${product.jersey_name} ${shirtSide} shirt`} loading="lazy" /> : <div className="image-placeholder">THE FOOTBALL SHELF</div>}
        <span className="product-badge">Matchday edit</span>
      </Link>
      <div className="product-info"><div><p className="product-team">{product.team?.team_name ?? "Football Shelf"}</p><h3>{product.jersey_name}</h3></div><strong>R{Number(product.price).toFixed(2)}</strong></div>
      <button className="add-button" onClick={() => addToBag(product)} disabled={busyId === product.jersey_id}>{busyId === product.jersey_id ? "Adding…" : "Add to bag"}<span>＋</span></button>
    </article>)}</div>}
  </>;
}
