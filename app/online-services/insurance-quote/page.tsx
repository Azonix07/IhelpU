import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { RequestForm } from '@/components/services/RequestForm';

export const metadata: Metadata = {
  title: 'Get an Insurance Quote',
  description: 'Request an instant quote for car, two-wheeler, health, life, or commercial vehicle insurance from top insurers.',
};

export default function InsuranceQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Apply Online"
        title={<>Get your best <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">insurance quote</span></>}
        description="Tell us what you need and we'll compare policies from top insurers to get you the right cover at the lowest premium. We'll confirm on WhatsApp within 30 minutes."
      />
      <section className="section">
        <div className="container-x max-w-2xl">
          <RequestForm
            serviceType="insurance-quote"
            title="Insurance quote request"
            fields={[
              {
                name: 'insuranceType',
                label: 'Insurance Type',
                required: true,
                options: ['Car Insurance', 'Two-Wheeler Insurance', 'Taxi / Commercial Vehicle', 'Health Insurance', 'Life Insurance', 'General Insurance'],
              },
              { name: 'vehicleOrPolicy', label: 'Vehicle No. / Existing Policy No. (optional)', placeholder: 'e.g. KL-47 AB 1234' },
              { name: 'renewalDate', label: 'Renewal / Start Date (optional)', type: 'date' },
            ]}
          />
        </div>
      </section>
    </>
  );
}
