import Link from "next/link";

const content: Record<string, { title: string; blocks: { heading: string; text: string }[] }> = {
  about: { title: "Our story", blocks: [
    { heading: "It's more than a shirt. It's our story.", text: "At The Football Shelf, we believe a football shirt is more than fabric. It carries identity, passion, and community. We're fans too, and we know the feeling of pulling on your team's colours before a big match." },
    { heading: "Curated by fans, for fans", text: "We bring together football shirts from the clubs and leagues that make the game unforgettable. Every piece on the shelf is chosen with supporters in mind." },
    { heading: "Our commitment", text: "We want shopping for your team to feel easy, thoughtful, and personal. If you need help with an order or a shirt, please get in touch." },
  ] },
  shipping: { title: "Shipping policy", blocks: [
    { heading: "Order processing", text: "Orders are prepared within 1–2 business days, excluding weekends and public holidays. We’ll share tracking information when it becomes available." },
    { heading: "Delivery estimates", text: "Standard delivery is estimated at 3–5 business days. Express delivery is estimated at 1–2 business days. International delivery timing depends on destination and customs processing." },
    { heading: "Need a hand?", text: "If your order is taking longer than expected, use the Contact page and include your order number." },
  ] },
  returns: { title: "Returns policy", blocks: [
    { heading: "30-day return window", text: "Contact us within 30 days of delivery to request a return for an unworn, unwashed item with its original tags and packaging." },
    { heading: "How it works", text: "Contact our team before sending an item back so we can provide return instructions. Please keep proof of postage. Customized or personalized items may not be eligible for return." },
    { heading: "Refunds and exchanges", text: "After an item is received and checked, approved refunds are returned to the original payment method. For a different size, we’ll help arrange an exchange where stock allows." },
  ] },
  terms: { title: "Terms & conditions", blocks: [
    { heading: "Using this store", text: "By using The Football Shelf, you agree to provide accurate information and use the store lawfully. Keep your account credentials private and tell us if you believe someone else has accessed your account." },
    { heading: "Products and orders", text: "We work to keep product details, availability, and prices accurate. An order request is subject to stock confirmation. We may contact you if we need to correct an error or cannot fulfil an order." },
    { heading: "Shipping and returns", text: "Delivery estimates and return conditions are described in our Shipping and Returns policies. Those pages form part of these terms." },
    { heading: "Contact", text: "Questions about these terms? Please use our Contact page." },
  ] },
};

export function PolicyContent({ page }: { page: keyof typeof content }) {
  const data = content[page];
  return <section className="policy-wrap"><span className="eyebrow">The Football Shelf</span><h1>{data.title}</h1><article className="policy-copy">{data.blocks.map((block) => <section key={block.heading}><h2>{block.heading}</h2><p>{block.text}</p></section>)}<p>More help? <Link href="/contact">Talk to our team →</Link></p></article></section>;
}
