import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { RequestForm } from '@/components/services/RequestForm';

export const metadata: Metadata = {
  title: 'Government Document Services',
  description: 'Apply online for passport, voter ID, ration card, Aadhaar, and certificates. We handle the paperwork and updates.',
};

export default function DocumentRequestPage() {
  return (
    <>
      <PageHero
        eyebrow="Apply Online"
        title={<>Government <span className="bg-gradient-to-r from-emerald-500 to-emerald-700 bg-clip-text text-transparent">document services</span></>}
        description="Passport, voter ID, ration card, Aadhaar, and certificates — apply online and we'll handle the paperwork, appointments, and updates for you."
      />
      <section className="section">
        <div className="container-x max-w-2xl">
          <RequestForm
            serviceType="document-request"
            title="Document service request"
            fields={[
              {
                name: 'documentType',
                label: 'Document / Service',
                required: true,
                options: [
                  'Passport — New',
                  'Passport — Renewal',
                  'Passport — Tatkal',
                  'Voter ID',
                  'Ration Card',
                  'Aadhaar (New / Update)',
                  'Birth Certificate',
                  'Death Certificate',
                  'Income Certificate',
                  'Caste Certificate',
                  'Other Certificate',
                ],
              },
              { name: 'applicantName', label: 'Applicant Name (if different)', placeholder: 'Name as it should appear' },
            ]}
          />
        </div>
      </section>
    </>
  );
}
