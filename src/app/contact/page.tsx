import type { Metadata } from 'next';
import { FAQ_SCHEMA } from '@/data/site-data';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Engineering Team — Request a Technical Quote',
  description: 'Contact Keshav Enterprises for turbine engineering RFQs, reverse engineering quotes, and 24×7 emergency breakdown support. Phone: +91 9149229448.',
  alternates: { canonical: 'https://keshaventerprises.in/contact' },
  openGraph: { title: 'Contact | Keshav Enterprises', description: 'Request a technical quote or emergency breakdown support.' },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <ContactClient />
    </>
  );
}
