'use client';

import { PageHero } from '@/components/ui/PageHero';
import { MapSection } from '@/components/home/MapSection';
import { EnquiryForm } from '@/components/home/EnquiryForm';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We're here to help"
        description="Visit our shop, call us, or send an enquiry online. We respond within 30 minutes during business hours."
      />
      <EnquiryForm />
      <MapSection />
    </>
  );
}
