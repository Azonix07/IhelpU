import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { PlateDesigner } from '@/components/plate/PlateDesigner';

export const metadata: Metadata = {
  title: 'HSRP Number Plate Booking (KL-47)',
  description: 'Design your KL-47 HSRP number plate, check fancy-number availability, and reserve online in Kodungallur.',
};

export default function NumberPlatePage() {
  return (
    <>
      <PageHero
        eyebrow="Apply Online"
        title={<>Design your <span className="bg-gradient-to-r from-gold-500 to-warm-600 bg-clip-text text-transparent">KL-47 plate</span></>}
        description="Preview your High-Security Registration Plate, check fancy-number availability, and reserve it — we handle the RTO paperwork and delivery."
      />
      <section className="section">
        <div className="container-x">
          <PlateDesigner />
        </div>
      </section>
    </>
  );
}
