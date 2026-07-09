import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { PlateDesigner } from '@/components/plate/PlateDesigner';

export const metadata: Metadata = {
  title: 'Fancy Number Booking (KL-47)',
  description: 'Book premium & fancy KL-47 registration numbers online in Kodungallur — check availability instantly and reserve with us.',
};

export default function NumberPlatePage() {
  return (
    <>
      <PageHero
        eyebrow="Apply Online"
        title={<>Book your <span className="bg-gradient-to-r from-gold-500 to-warm-600 bg-clip-text text-transparent">KL-47 fancy number</span></>}
        description="Choose your lucky fancy number, check its availability in real time, and reserve it with us — we handle the RTO booking and confirm your reservation on WhatsApp."
      />
      <section className="section">
        <div className="container-x">
          <PlateDesigner />
        </div>
      </section>
    </>
  );
}
