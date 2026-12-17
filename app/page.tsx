import Link from "next/link";
import { getJerseys } from "@/lib/catalog";
import { ProductGrid } from "@/components/product-grid";
import { sourcedProducts } from "@/lib/source-products";
import { SourcedProductGrid } from "@/components/sourced-product-grid";

export default async function HomePage() {
  const products = (await getJerseys()).slice(0, 8);
  return <>
    <section className="hero">
      <video className="hero-video" autoPlay muted loop playsInline poster="/assets/company-logo.png"><source src="/assets/football-promo.mp4" type="video/mp4" /></video>
      <div className="hero-shade" />
      <div className="hero-content"><span className="eyebrow light">A shelf full of stories</span><h1>Wear your<br /><em>whole heart.</em></h1><p>For the shirts, the stories, and every matchday in between.</p><Link className="button button-light" href="/collections/men">Explore the collection <span>↗</span></Link></div>
      <span className="hero-side-note">THE FOOTBALL SHELF · EST. FOR FANS</span>
    </section>
    <section className="intro-strip"><p>For the love of the shirt.</p><span>Curated football shirts for the moments that stay with you.</span><span className="intro-mark">✳</span></section>
    <section className="home-collection section-shell"><div className="section-heading"><div><span className="eyebrow">The matchday edit</span><h2>Find your <em>colours.</em></h2></div><Link className="text-link" href="/collections/men">Shop all shirts <span>↗</span></Link></div><ProductGrid products={products} /></section>
    <section className="section-shell sourced-section"><div className="section-heading"><div><span className="eyebrow">From the official club shops</span><h2>More shirts, <em>more stories.</em></h2><p className="sourced-intro">A few current South African favourites, linked straight to their official stores.</p></div></div><SourcedProductGrid products={sourcedProducts} /></section>
    <section className="story-band"><div className="story-image"><img src="/assets/company-logo.png" alt="The Football Shelf crest" /></div><div className="story-copy"><span className="eyebrow">More than a shirt</span><h2>Some things you just <em>feel.</em></h2><p>The walk to the ground. The first whistle. That old shirt you keep reaching for. We’re fans too, and we believe every shirt carries a little piece of the game we love.</p><Link className="text-link" href="/about">A little about us <span>↗</span></Link></div></section>
    <section className="service-row"><div><span>01</span><h3>Picked by fans</h3><p>Clubs and colours we love.</p></div><div><span>02</span><h3>Matchday ready</h3><p>Made for the moments that matter.</p></div><div><span>03</span><h3>Here to help</h3><p>Real people, right here in SA.</p></div></section>
  </>;
}
