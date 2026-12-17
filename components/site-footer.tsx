import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><img src="/assets/logo.png" alt="The Football Shelf" /><p>For the shirts, the stories, and every matchday in between.</p></div>
      <div className="footer-column"><h3>Shop</h3><Link href="/collections/men">Men</Link><Link href="/collections/women">Women</Link><Link href="/collections/kids">Kids</Link></div>
      <div className="footer-column"><h3>Help</h3><Link href="/policies/shipping">Shipping</Link><Link href="/policies/returns">Returns</Link><Link href="/contact">Contact us</Link></div>
      <div className="footer-column"><h3>About</h3><Link href="/about">Our story</Link><Link href="/policies/terms">Terms & conditions</Link><a href="https://www.instagram.com/TheFootballShelf_" target="_blank" rel="noreferrer">Instagram ↗</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} The Football Shelf</span><span>Made for the love of the game.</span></div>
  </footer>;
}
