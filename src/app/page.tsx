import type { Metadata } from 'next';
import { SITE_URL, LOCAL_SCHEMA } from '@/data/site-data';

import { HeroSection }        from '@/components/sections/HeroSection';
import { OEMMarquee }         from '@/components/sections/OEMMarquee';
import { StatsSection }       from '@/components/sections/StatsSection';
import { ServicesPreview }    from '@/components/sections/ServicesPreview';
import { ProductsMarquee }    from '@/components/sections/ProductsMarquee';
import { IndustriesStrip }    from '@/components/sections/IndustriesStrip';
import { TrustSection }       from '@/components/sections/TrustSection';
import { CapabilitiesSection} from '@/components/sections/CapabilitiesSection';
import { BlogPreview }        from '@/components/sections/BlogPreview';
import { FAQSection }         from '@/components/sections/FAQSection';
import { CTASection }         from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Industrial Turbine Engineering & Spares — Shamli, UP',
  description:
    'Keshav Enterprises — precision turbine overhauling, reverse engineering, dynamic balancing, and OEM-compatible spares for steam turbines 5 kW to 27 MW. Serving power generation, sugar mills, paper mills, oil & gas industries across India.',
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: 'Keshav Enterprises | Industrial Turbine Engineering — Shamli, UP',
    description: 'Precision turbine overhauling, reverse engineering, and OEM-compatible spares for steam turbines 5 kW to 27 MW.',
    url: SITE_URL,
    images: [{ url: '/og-image.webp', width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_SCHEMA) }}
      />
      {/* 1. Full-screen hero */}
      <HeroSection />
      {/* 2. OEM brand marquee */}
      <OEMMarquee />
      {/* 3. 4 key stats */}
      <StatsSection />
      {/* 4. 6 services grid */}
      <ServicesPreview />
      {/* 5. Auto-scrolling products strip */}
      <ProductsMarquee />
      {/* 6. 6 industries grid */}
      <IndustriesStrip />
      {/* 7. Trust badges + USP list (dark bg) */}
      <TrustSection />
      {/* 8. Manufacturing capabilities */}
      <CapabilitiesSection />
      {/* 9. Blog preview cards */}
      <BlogPreview />
      {/* 10. FAQ accordion */}
      <FAQSection />
      {/* 11. CTA band */}
      <CTASection />
    </>
  );
}
