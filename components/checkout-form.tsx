"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type CheckoutItem = { jersey_id: number; quantity: number; jersey: { jersey_name: string; price: number } | null };

export function CheckoutForm() {
  const [items, setItems] = useState<CheckoutItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const supabase = createClient();
  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { window.location.assign("/login?redirect=%2Fcheckout"); return; }
      const { data } = await supabase.from("cart_items").select("jersey_id, quantity, jersey:jerseys(jersey_name, price)");
      setItems((data ?? []) as unknown as CheckoutItem[]); setLoading(false);
    }
    void load();
  }, [supabase]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    const { data, error } = await supabase.rpc("place_order", { p_shipping_address: values });
    if (error) { setError(error.message); setBusy(false); return; }
    window.location.assign(`/account?order=${encodeURIComponent(String(data))}`);
  }

  if (loading) return <section className="checkout-page"><h1 className="page-title">Preparing checkout…</h1></section>;
  if (!items.length) return <section className="checkout-page"><div className="empty-state"><h2>Your bag is empty.</h2><Link className="button button-dark" href="/collections/men">Back to the collection</Link></div></section>;
  const total = items.reduce((sum, item) => sum + Number(item.jersey?.price ?? 0) * item.quantity, 0);
  return <section className="checkout-page"><span className="eyebrow">Almost matchday</span><h1 className="page-title">Checkout.</h1><div className="checkout-grid">
    <form className="checkout-form" onSubmit={submit}><h2>Delivery details</h2><input name="name" autoComplete="name" placeholder="Full name" required /><input name="email" type="email" autoComplete="email" placeholder="Email address" required /><input name="street" autoComplete="street-address" placeholder="Street address" required /><div className="form-row"><input name="city" autoComplete="address-level2" placeholder="City" required /><input name="postal_code" autoComplete="postal-code" placeholder="Postal code" required /></div><input name="country" autoComplete="country-name" placeholder="Country" defaultValue="South Africa" required />{error && <p role="alert" className="form-error">{error}</p>}<p className="form-note">Submitting creates an order request. No payment details are collected here.</p><button className="button button-dark" disabled={busy}>{busy ? "Placing order…" : "Place order request"}</button></form>
    <aside className="order-panel"><h2>Your order</h2>{items.map((item) => <div className="order-line" key={item.jersey_id}><span>{item.jersey?.jersey_name} × {item.quantity}</span><strong>R{(Number(item.jersey?.price ?? 0) * item.quantity).toFixed(2)}</strong></div>)}<p className="summary-line" style={{ marginTop: 20 }}><strong>Total</strong><strong>R{total.toFixed(2)}</strong></p></aside>
  </div></section>;
}
