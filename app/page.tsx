import { Hero } from '@/components/home/Hero';
import { TrustBar } from '@/components/home/TrustBar';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { OnlineFlow } from '@/components/home/OnlineFlow';
import { WhyUs } from '@/components/home/WhyUs';
import { PromoBanner } from '@/components/home/PromoBanner';
import { Testimonials } from '@/components/home/Testimonials';
import { EnquiryForm } from '@/components/home/EnquiryForm';
import { MapSection } from '@/components/home/MapSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <OnlineFlow />
      <WhyUs />
      <PromoBanner />
      <Testimonials />
      <EnquiryForm />
      <MapSection />
    </>
  );
}
