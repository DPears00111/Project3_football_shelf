import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export const metadata = { title: "Your account" };
export default async function AccountPage() {
  const supabase = await createClient();
  if (!supabase) return <div className="policy-wrap"><div className="site-notice">Connect your Supabase project to use accounts.</div></div>;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: orders } = await supabase.from("orders").select("order_id,status,total_amount,created_at,order_items(jersey_name,quantity)").order("created_at", { ascending: false });
  return <section className="cart-page"><span className="eyebrow">Your football shelf</span><h1 className="page-title">Hello{user.user_metadata.full_name ? `, ${user.user_metadata.full_name.split(" ")[0]}` : ""}.</h1><p className="form-note">Signed in as {user.email}</p><div className="section-heading" style={{ marginTop: 45 }}><h2 style={{ font: "500 30px var(--serif)" }}>Your orders</h2><Link className="text-link" href="/collections/men">Shop shirts ↗</Link></div>{!orders?.length ? <div className="empty-state"><h2>No orders yet.</h2><p>Your next matchday favourite might be waiting.</p><Link className="button button-dark" href="/collections/men">Explore shirts</Link></div> : orders.map((order) => <article className="cart-row" key={order.order_id}><div><span className="eyebrow">{new Date(order.created_at).toLocaleDateString()}</span><h3>Order {order.order_id.slice(0, 8).toUpperCase()}</h3><p>{order.order_items.map((item) => `${item.jersey_name} × ${item.quantity}`).join(" · ")}</p></div><div className="cart-row-total"><strong>R{Number(order.total_amount).toFixed(2)}</strong><p>{order.status}</p></div></article>)}</section>;
}
