import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product-grid";
import { getJerseys } from "@/lib/catalog";

export default async function JerseyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const products = await getJerseys();
  const product = products.find((item) => item.jersey_id === Number(id));
  if (!product) notFound();
  const related = products.filter((item) => item.jersey_id !== product.jersey_id).slice(0, 4);
  return <>
    <section className="detail-layout">
      <div className="detail-photo">{product.img_url_home && <img src={product.img_url_home} alt={`${product.jersey_name} home shirt`} />}</div>
      <div className="detail-copy"><span className="eyebrow">The matchday edit</span><h1>{product.jersey_name}</h1><p className="price">R{Number(product.price).toFixed(2)}</p><p>{product.description || `A shirt for every part of your football story. ${product.jersey_name} colours, ready for matchday.`}</p><p>Price is shown in South African rand. Add this shirt to your bag and keep the game close.</p><div className="detail-add" style={{ maxWidth: 280, marginTop: 26 }}><ProductGrid products={[product]} /></div></div>
    </section>
    <section className="section-shell"><div className="section-heading"><div><span className="eyebrow">One more for the shelf</span><h2>You might <em>love.</em></h2></div></div><ProductGrid products={related} /></section>
  </>;
}
