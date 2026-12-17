import type { SourcedProduct } from "@/lib/source-products";

export function SourcedProductGrid({ products }: { products: SourcedProduct[] }) {
  if (!products.length) return null;

  return (
    <>
      <div className="sourced-grid">
        {products.map((product) => (
          <article className="sourced-card" key={product.id}>
            <a
              className="sourced-image"
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${product.name} at ${product.retailer}`}
            >
              <img src={product.image} alt={product.name} loading="lazy" />
              <span className="sourced-badge">Official store listing</span>
            </a>
            <div className="sourced-details">
              <p className="product-team">{product.team} | {product.season}</p>
              <h3>{product.name}</h3>
              <div className="sourced-price">
                <strong>R{product.price.toLocaleString("en-ZA")}</strong>
                <span>listed at retailer</span>
              </div>
              <p className="sourced-retailer">{product.retailer}</p>
              <a
                className="sourced-link"
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View at official store <span>-&gt;</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="sourced-disclaimer">
        These are listings from official team stores. Prices and availability can change; check the retailer&apos;s page before ordering.
      </p>
    </>
  );
}
