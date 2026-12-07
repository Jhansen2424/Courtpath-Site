import { productJsonLd } from "@/lib/productSchema";

/** Courtpath's plans and prices as structured data (lib/productSchema.ts), on the homepage and /pricing. */
export default function ProductJsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />;
}
