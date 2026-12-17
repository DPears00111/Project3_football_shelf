import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/mens", destination: "/collections/men", permanent: true },
      { source: "/men", destination: "/collections/men", permanent: true },
      { source: "/womens", destination: "/collections/women", permanent: true },
      { source: "/women", destination: "/collections/women", permanent: true },
      { source: "/kids", destination: "/collections/kids", permanent: true },
      { source: "/aboutus", destination: "/about", permanent: true },
      { source: "/contactUs", destination: "/contact", permanent: true },
      { source: "/shippingPolicy", destination: "/policies/shipping", permanent: true },
      { source: "/returns", destination: "/policies/returns", permanent: true },
      { source: "/TermsAndConditions", destination: "/policies/terms", permanent: true },
    ];
  },
};

export default nextConfig;
