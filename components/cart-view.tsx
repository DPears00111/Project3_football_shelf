"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type CartRow = { jersey_id: number; quantity: number; jersey: { jersey_name: string; img_url_home: string | null; price: number } | null };

export function CartView() {
  const [items, setItems] = useState<CartRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const supabase = createClient();
  const reload = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { window.location.assign("/login?redirect=%2Fcart"); return; }
    const { data, error } = await supabase.from("cart_items").select("jersey_id, quantity, jersey:jerseys(jersey_name, img_url_home, price)").order("created_at");
    if (error) setMessage(error.message);
    setItems((data ?? []) as unknown as CartRow[]);
    setLoading(false);
  }, [supabase]);
  useEffect(() => { void reload(); }, [reload]);

  async function changeQuantity(id: number, quantity: number) {
    if (quantity < 1) return remove(id);
    const { error } = await supabase.from("cart_items").update({ quantity }).eq("jersey_id", id);
    if (error) setMessage("We couldn’t update the quantity."); else await reload();
  }
  async function remove(id: number) {
    const { error } = await supabase.from("cart_items").delete().eq("jersey_id", id);
    if (error) setMessage("We couldn’t remove that shirt."); else await reload();
  }

  const total = items.reduce((sum, item) => sum + Number(item.jersey?.price ?? 0) * item.quantity, 0);
  if (loading) return <section className="cart-page"><span className="eyebrow">Your bag</span><h1 className="page-title">One moment…</h1></section>;
  return <section className="cart-page"><span className="eyebrow">Your football shelf</span><h1 className="page-title">Your bag.</h1>
    {message && <p className="form-error" role="alert">{message}</p>}
    {!items.length ? <div className="empty-state"><h2>Your bag is waiting.</h2><p>Find a shirt that feels like yours.</p><Link className="button button-dark" href="/collections/men">Explore the collection</Link></div> : <>
      {items.map((item) => <article className="cart-row" key={item.jersey_id}>
        {item.jersey?.img_url_home ? <img src={item.jersey.img_url_home} alt={item.jersey.jersey_name} /> : <div className="image-placeholder" />}
        <div><span className="eyebrow">Matchday edit</span><h3>{item.jersey?.jersey_name}</h3><p>R{Number(item.jersey?.price ?? 0).toFixed(2)} each</p><div className="quantity-controls"><button aria-label="Decrease quantity" onClick={() => changeQuantity(item.jersey_id, item.quantity - 1)}>−</button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => changeQuantity(item.jersey_id, item.quantity + 1)}>＋</button></div><button className="remove-button" onClick={() => remove(item.jersey_id)}>Remove</button></div>
        <strong className="cart-row-total">R{(Number(item.jersey?.price ?? 0) * item.quantity).toFixed(2)}</strong>
      </article>)}
      <aside className="cart-summary"><p className="summary-line"><span>Subtotal</span><strong>R{total.toFixed(2)}</strong></p><p className="form-note">Shipping is arranged after your order is submitted.</p><Link className="button button-dark" href="/checkout">Continue to checkout <span>→</span></Link></aside>
    </>}
  </section>;
}
