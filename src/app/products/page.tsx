import type { Metadata } from 'next';
import { PRODUCTS, PRODUCT_CATEGORIES } from '@/data/site-data';
import ProductsPageClient from './ProductsClient';

export const metadata: Metadata = {
  title: 'Product Catalog — Turbine Spares, Filters & Expansion Joints',
  description: `${PRODUCTS.length} precision-engineered industrial products: turbine spares, filter elements, expansion joints, strainers, flexible hoses, rubber products, and electronic equipment. ISO/API/ASME compliant.`,
  alternates: { canonical: 'https://keshaventerprises.in/products' },
  openGraph: {
    title: 'Industrial Product Catalog | Keshav Enterprises',
    description: `${PRODUCTS.length} products across ${PRODUCT_CATEGORIES.length - 1} categories. Turbine spares, filter elements, expansion joints & more.`,
  },
};

export default function ProductsPage() {
  return <ProductsPageClient />;
}
