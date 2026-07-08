import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { RequestForm } from '@/components/services/RequestForm';

export const metadata: Metadata = {
  title: 'Request a Service',
  description: 'Tell us what you need — loan assistance, or any service — and our team will get back to you.',
};

export default function GenericRequestPage() {
  return (
    <>
      <PageHero
        eyebrow="Apply Online"
        title={<>Request a <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">service</span></>}
        description="Loan assistance or anything else — describe what you need and we'll get back to you with the next steps. Confirmation on WhatsApp within 30 minutes."
      />
      <section className="section">
        <div className="container-x max-w-2xl">
          <RequestForm
            serviceType="generic-request"
            title="Service request"
            fields={[
              {
                name: 'serviceNeeded',
                label: 'What do you need help with?',
                required: true,
                options: [
                  'Loan Assistance — Personal',
                  'Loan Assistance — Home',
                  'Loan Assistance — Vehicle',
                  'Loan Assistance — Business',
                  'Other Service',
                ],
              },
              { name: 'details', label: 'Details', type: 'textarea', placeholder: 'Amount, tenure, or anything else that helps us assist you…' },
            ]}
          />
        </div>
      </section>
    </>
  );
}
