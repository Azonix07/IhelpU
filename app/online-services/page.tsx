'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getOnlineServices } from '@/lib/data/services';
import { formatINR } from '@/lib/utils';
import { ArrowRight, Clock, Shield, Car, Plane, FileText, Receipt, Zap, Printer } from 'lucide-react';

const flowPages: {
  slug: string;
  title: string;
  desc: string;
  icon: typeof Car;
  color: string;
  featured?: boolean;
  href?: string;
}[] = [
  { slug: 'print', title: 'Student Print Hub', desc: 'Upload PDFs, choose print options, and pick up — with live pricing.', icon: Printer, color: 'from-brand-500 to-warm-500', featured: true, href: '/print' },
  { slug: 'number-plate', title: 'Fancy Number Booking', desc: 'Check KL-47 fancy number availability and reserve your lucky number online.', icon: Car, color: 'from-amber-500 to-orange-600' },
  { slug: 'insurance-quote', title: 'Insurance Quote', desc: 'Get instant quotes for auto, health, and life insurance.', icon: Shield, color: 'from-brand-500 to-brand-700' },
  { slug: 'ticket-booking', title: 'Ticket Booking', desc: 'Domestic & international flights, bus bookings.', icon: Plane, color: 'from-orange-500 to-amber-600' },
  { slug: 'document-request', title: 'Document Services', desc: 'Passport, voter ID, ration card, certificates, Aadhaar.', icon: FileText, color: 'from-emerald-500 to-emerald-700' },
  { slug: 'bill-payment', title: 'Bill Payment', desc: 'Electricity, water, phone, DTH, and recharge.', icon: Receipt, color: 'from-purple-500 to-purple-700' },
];

export default function OnlineServicesPage() {
  const onlineServices = getOnlineServices();

  return (
    <>
      <PageHero
        eyebrow="Apply Online"
        title={<>Get your services done <span className="bg-gradient-to-r from-warm-500 to-gold-500 bg-clip-text text-transparent">online</span></>}
        description="No need to visit our shop first. Apply online, track progress in real time, and collect from our shop when it's ready."
      >
        <div className="flex items-center gap-4 text-sm text-foreground/70">
          <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-amber-400" /> Instant confirmation</span>
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-emerald-400" /> Real-time tracking</span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x">
          <SectionHeader
            eyebrow="Online Services"
            title={<>Choose what you need</>}
            description="Select a service category below to get started with your online application."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {flowPages.map((flow, i) => (
              <motion.div
                key={flow.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={flow.featured ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <Link
                  href={flow.href ?? `/online-services/${flow.slug}`}
                  className="group block h-full p-6 rounded-2xl border border-border/50 bg-card hover:border-brand-500/20 hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${flow.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform`}>
                    <flow.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-display font-bold text-lg mb-2">{flow.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{flow.desc}</p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-300 group-hover:gap-3 transition-all">
                    Get Started <ArrowRight className="w-4 h-4" />
                  </div>
                  {flow.featured && (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 text-xs font-medium">
                      <Zap className="w-3 h-3" /> Most Popular
                    </div>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* All online services count */}
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{onlineServices.length}+ services</span> available for online application
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
