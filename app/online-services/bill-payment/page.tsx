import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { RequestForm } from '@/components/services/RequestForm';

export const metadata: Metadata = {
  title: 'Bill Payments & Recharge',
  description: 'Pay electricity, water, gas, phone, and broadband bills, or recharge mobile & DTH — quick and hassle-free.',
};

export default function BillPaymentPage() {
  return (
    <>
      <PageHero
        eyebrow="Apply Online"
        title={<>Bill payments & <span className="bg-gradient-to-r from-warm-500 to-warm-700 bg-clip-text text-transparent">recharge</span></>}
        description="Electricity, water, gas, phone, broadband, mobile and DTH — send us the details and we'll process it instantly. Confirmation on WhatsApp."
      />
      <section className="section">
        <div className="container-x max-w-2xl">
          <RequestForm
            serviceType="bill-payment"
            title="Bill payment request"
            fields={[
              {
                name: 'billType',
                label: 'Bill / Recharge Type',
                required: true,
                options: ['Electricity (KSEB)', 'Water', 'Gas', 'Mobile Recharge', 'DTH Recharge', 'Broadband', 'Landline / Phone'],
              },
              { name: 'consumerNumber', label: 'Consumer / Mobile / Account No.', required: true, placeholder: 'Number on your bill' },
              { name: 'amount', label: 'Amount (₹)', type: 'number', placeholder: 'e.g. 850' },
            ]}
          />
        </div>
      </section>
    </>
  );
}
