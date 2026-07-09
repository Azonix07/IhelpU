'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Award, Users, Clock, MapPin, Heart, Target } from 'lucide-react';

const milestones = [
  { year: '2018', title: 'Founded', desc: 'Started as a small service center in Kodungallur.' },
  { year: '2019', title: 'Insurance Services', desc: 'Became authorized agent for major insurers.' },
  { year: '2021', title: 'Digital Transformation', desc: 'Launched online service request system.' },
  { year: '2023', title: '5000+ Clients', desc: 'Crossed 5000 happy families served.' },
  { year: '2024', title: 'Online Portal', desc: 'Full online application and tracking system launched.' },
];

const values = [
  { icon: Heart, title: 'Customer First', desc: 'Every decision starts with what\'s best for our customers.' },
  { icon: Target, title: 'Transparency', desc: 'No hidden charges. Clear communication at every step.' },
  { icon: Clock, title: 'Speed', desc: 'We respect your time. Fast processing, no delays.' },
  { icon: Award, title: 'Expertise', desc: '8+ years of experience across 50+ service categories.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={<>Serving Kodungallur with <span className="bg-gradient-to-r from-warm-500 to-gold-500 bg-clip-text text-transparent">trust & dedication</span></>}
        description="Since 2018, I Help You Online Kendram has been the go-to service center for thousands of families in Kodungallur and Thrissur district."
      />

      {/* Stats */}
      <section className="py-12 border-b border-border/50">
        <div className="container-x">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Users, value: '5,000+', label: 'Families Served' },
              { icon: Award, value: '8+', label: 'Years Experience' },
              { icon: Clock, value: '50+', label: 'Services Offered' },
              { icon: MapPin, value: '1', label: 'Trusted Location' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-6 h-6 text-brand-500 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-display font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team photo */}
      <section className="section">
        <div className="container-x">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden border border-border shadow-card aspect-[16/7]"
          >
            <Image
              src="/images/team-photo.png"
              alt="The I Help You Online Kendram team at our Kodungallur service center"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="eyebrow-gold mb-3">Our Team</span>
              <h3 className="text-white font-display font-bold text-xl md:text-2xl max-w-xl">
                Real people who know your paperwork inside out
              </h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section pt-0">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                eyebrow="Our Story"
                title="From a small shop to Kodungallur's most trusted service center"
                align="left"
              />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I Help You Online Kendram started in 2018 with a simple mission: make government and financial services accessible to everyone in Kodungallur without the hassle of traveling to district offices or dealing with complex paperwork.
                </p>
                <p>
                  Over the years, we&apos;ve grown from a small insurance agency to a comprehensive service center handling everything from passport applications to KL-47 fancy number bookings, air ticket reservations to bill payments.
                </p>
                <p>
                  Today, with our online portal, you don&apos;t even need to visit our shop to get started. Apply from home, track progress online, and simply pick it up when it&apos;s ready.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-4 p-4 rounded-xl border border-border/50 bg-card hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 rounded-xl bg-brand-50 dark:bg-brand-950/40 flex items-center justify-center shrink-0">
                    <span className="font-display font-bold text-brand-600 text-sm">{m.year}</span>
                  </div>
                  <div>
                    <div className="font-semibold">{m.title}</div>
                    <div className="text-sm text-muted-foreground">{m.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-muted/30">
        <div className="container-x">
          <SectionHeader eyebrow="Our Values" title="What drives us every day" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-2xl border border-border/50 bg-card text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/40 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-5 h-5 text-brand-600" />
                </div>
                <h4 className="font-bold mb-1">{v.title}</h4>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
