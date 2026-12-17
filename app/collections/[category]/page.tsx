import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product-grid";
import { getJerseys } from "@/lib/catalog";
import { sourcedProducts } from "@/lib/source-products";
import { SourcedProductGrid } from "@/components/sourced-product-grid";

const collections: Record<string, { title: string; sub: string }> = {
  men: { title: "For him.", sub: "Football shirts for the terraces, the sofa, and every stop in between." },
  women: { title: "For her.", sub: "The same love for the game, in all the colours you carry." },
  kids: { title: "For the next generation.", sub: "Little shirts for the biggest football feelings." },
};

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const collection = collections[category];
  return { title: collection ? `${category[0].toUpperCase()}${category.slice(1)} collection` : "Collection" };
}

export default async function CollectionPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const collection = collections[category];
  if (!collection) notFound();
  const products = await getJerseys();
  const externalProducts = sourcedProducts.filter((item) => item.category === category);
  return <>
    <section className="collection-hero"><span className="eyebrow">The Football Shelf collection</span><h1>{collection.title}</h1><p>{collection.sub}</p></section>
    <section className="section-shell collection-main"><div className="collection-tools"><span>Football shirts</span><span>{products.length} {products.length === 1 ? "piece" : "pieces"} &nbsp; · &nbsp; Prices in ZAR</span></div><ProductGrid products={products} /></section>
    {externalProducts.length > 0 && <section className="section-shell sourced-section"><div className="section-heading"><div><span className="eyebrow">From the official club shops</span><h2>More matchday <em>favourites.</em></h2><p className="sourced-intro">Listings from team stores. Following a link takes you to that retailer.</p></div></div><SourcedProductGrid products={externalProducts} /></section>}
  </>;
}
