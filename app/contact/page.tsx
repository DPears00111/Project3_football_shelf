import Link from "next/link";
export const metadata = { title: "Contact us" };
export default function ContactPage() {
  return <section className="policy-wrap"><span className="eyebrow">Here for the fans</span><h1>Say hello.</h1><article className="policy-copy"><h2>We’d love to hear from you.</h2><p>Questions about a shirt, an order, or anything else? Send us a message on Instagram and we’ll get back to you.</p><p><a className="button button-dark" href="https://www.instagram.com/TheFootballShelf_" target="_blank" rel="noreferrer">Message us on Instagram ↗</a></p><p>For order questions, please include your order number so we can help faster.</p><Link href="/">Back to the shelf →</Link></article></section>;
}
