import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PrintHub } from '@/components/print/PrintHub';
import { Zap, BadgePercent, Award, IndianRupee, ShieldCheck, CalendarClock, Clock, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Student Print Hub — Upload PDF & Print Online',
  description:
    'Upload your PDF, choose print options (B&W/colour, A4/A3, binding), and pick it up. Fast, affordable student printing in Kodungallur with same-day service.',
  keywords: ['online printing Kodungallur', 'student printing Kerala', 'PDF printing', 'spiral binding Kodungallur', 'photocopy Kodungallur'],
};

const benefits = [
  { icon: Zap, title: 'Fast Printing', desc: 'Quick turnaround so you never miss a submission deadline.' },
  { icon: BadgePercent, title: 'Bulk Order Discounts', desc: 'Automatic 10% off on large orders over 100 printed pages.' },
  { icon: Award, title: 'High-Quality Prints', desc: 'Crisp text and sharp images on every page, every time.' },
  { icon: IndianRupee, title: 'Affordable Student Pricing', desc: 'Transparent per-page rates built for student budgets.' },
  { icon: ShieldCheck, title: 'Secure PDF Handling', desc: 'Your files are stored privately and only accessed to print.' },
  { icon: CalendarClock, title: 'Same-Day Printing', desc: 'Order early and collect the same day, wherever possible.' },
];

function PrinterIllustration() {
  return (
    <svg viewBox="0 0 200 170" className="w-40 h-auto md:w-48 drop-shadow-md" role="img" aria-label="Printer">
      {/* incoming sheet */}
      <rect x="55" y="6" width="90" height="52" rx="6" className="fill-white dark:fill-slate-200" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="65" y="18" width="55" height="4" rx="2" className="fill-brand-300" />
      <rect x="65" y="28" width="70" height="4" rx="2" className="fill-slate-300" />
      <rect x="65" y="38" width="45" height="4" rx="2" className="fill-slate-300" />
      {/* printer body */}
      <rect x="35" y="52" width="130" height="70" rx="14" className="fill-brand-600" />
      <rect x="35" y="52" width="130" height="70" rx="14" className="fill-black/0" />
      <rect x="47" y="64" width="106" height="16" rx="5" className="fill-brand-800/60" />
      <circle cx="150" cy="98" r="5" className="fill-emerald-400" />
      <circle cx="134" cy="98" r="5" className="fill-warm-400" />
      {/* output tray */}
      <rect x="52" y="118" width="96" height="10" rx="4" className="fill-brand-700" />
      {/* printed sheet coming out */}
      <rect x="60" y="112" width="80" height="52" rx="6" className="fill-white dark:fill-slate-100" stroke="#e2e8f0" strokeWidth="2" />
      <rect x="70" y="124" width="60" height="4" rx="2" className="fill-slate-300" />
      <rect x="70" y="134" width="48" height="4" rx="2" className="fill-slate-300" />
      <rect x="70" y="144" width="55" height="4" rx="2" className="fill-slate-300" />
    </svg>
  );
}

export default function PrintPage() {
  return (
    <>
      <PageHero
        eyebrow="📚 Student Print Hub"
        title={<>Upload Your PDF & <span className="bg-gradient-to-r from-brand-500 to-warm-500 bg-clip-text text-transparent">Print with Ease</span></>}
        description="No need to visit the shop first. Upload your PDF, choose your print options, and we'll have it ready for pickup."
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-1.5 text-foreground/80"><Zap className="w-4 h-4 text-warm-500" /> Same-day printing</span>
          <span className="inline-flex items-center gap-1.5 text-foreground/80"><ShieldCheck className="w-4 h-4 text-emerald-500" /> Secure PDF handling</span>
          <span className="inline-flex items-center gap-1.5 text-foreground/80"><IndianRupee className="w-4 h-4 text-brand-500" /> Student pricing</span>
        </div>
      </PageHero>

      {/* Intro band with illustration */}
      <section className="pt-10 md:pt-14">
        <div className="container-x">
          <div className="flex flex-col sm:flex-row items-center gap-6 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-brand-50 to-warm-50 dark:from-brand-950/30 dark:to-warm-950/20 border border-border">
            <div className="shrink-0 animate-float">
              <PrinterIllustration />
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-xl md:text-2xl font-bold mb-1.5">Printing, minus the queue.</h2>
              <p className="text-muted-foreground max-w-xl">
                Drag in your notes, assignments or project reports as PDF, set exactly how you want them printed, and see the price instantly. Place the order online or send it over WhatsApp — collect when it&apos;s ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The hub */}
      <section className="section pt-10 md:pt-12">
        <div className="container-x">
          <PrintHub />
        </div>
      </section>

      {/* Why students choose us */}
      <section className="section bg-muted/30">
        <div className="container-x">
          <SectionHeader
            eyebrow="Why students choose us"
            title={<>Printing made for <span className="bg-gradient-to-r from-brand-500 to-warm-500 bg-clip-text text-transparent">student life</span></>}
            description="Reliable, affordable and fast — everything you need before that deadline."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="group p-6 rounded-2xl border border-border bg-card hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-300 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <b.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-1 flex items-center gap-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-emerald-500" /> Open Mon–Sat, 9 AM – 8 PM</span>
            <span className="hidden sm:inline">·</span>
            <span className="inline-flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-warm-500" /> Trusted by students across Kodungallur</span>
          </div>
        </div>
      </section>
    </>
  );
}
