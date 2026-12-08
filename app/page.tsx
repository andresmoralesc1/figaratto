import { FigarattoBespokeHome } from "@/components/brand-home";
import { BRAND_META, BRAND_PRODUCTS } from "@/lib/brand-data";

export default function HomePage() {
  return <FigarattoBespokeHome meta={BRAND_META} products={BRAND_PRODUCTS} />;
}
