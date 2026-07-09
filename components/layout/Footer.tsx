'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, ArrowRight, MessageCircle } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';
import { useSettings } from '@/components/settings/SettingsProvider';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Footer() {
  const { t } = useTranslation();
  const s = useSettings();
  const socials = [
    { Icon: Facebook, href: s.facebook, label: 'Facebook' },
    { Icon: Instagram, href: s.instagram, label: 'Instagram' },
    { Icon: Youtube, href: s.youtube, label: 'YouTube' },
  ].filter((x) => x.href);

  const quickLinks = [
    { href: '/services', label: t('footer.allServices') },
    { href: '/online-services', label: t('footer.applyOnline') },
    { href: '/online-services/number-plate', label: t('footer.numberPlate') },
    { href: '/tour-packages', label: t('footer.tourPackages') },
    { href: '/track', label: t('footer.trackRequest') },
    { href: '/contact', label: t('footer.contactUs') },
  ];

  const services = [
    t('footer.autoInsurance'),
    t('footer.healthInsurance'),
    t('footer.airTicket'),
    t('footer.passport'),
    t('footer.rto'),
    t('footer.aadhaar'),
    t('footer.bills'),
    t('footer.tours'),
  ];

  return (
    <footer className="relative bg-gradient-to-br from-brand-950 via-brand-900 to-brand-950 text-brand-100 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-700/40 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-warm-500/15 rounded-full blur-[80px]" />
      </div>

      <div className="relative">
        {/* CTA banner */}
        <div className="border-b border-brand-800">
          <div className="container-x py-10 md:py-12 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div>
              <h3 className="text-white text-2xl md:text-3xl font-display font-bold mb-2">
                {t('footer.needHelpNow')}
              </h3>
              <p className="text-brand-200 text-[16px]">{t('footer.needHelpDesc')}</p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href={`tel:${s.phoneE164}`} className="btn-warm btn-lg">
                <Phone className="w-5 h-5" />
                {t('common.callUs')}: {s.phoneDisplay}
              </a>
              <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-success btn-lg">
                <MessageCircle className="w-5 h-5" />
                {t('common.whatsapp')}
              </a>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="container-x pt-14 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-warm-500 to-warm-600 flex items-center justify-center font-display font-extrabold text-sm text-white shadow-md">
                  IHY
                </div>
                <div>
                  <div className="font-display font-bold text-white text-base">I Help You</div>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-brand-300 font-semibold">
                    Online Kendram
                  </div>
                </div>
              </div>
              <p className="text-[15px] text-brand-200 leading-[1.65] mb-6 max-w-sm">
                {t('footer.aboutDesc')}
              </p>
              {socials.length > 0 && (
                <div className="flex gap-2 mb-6">
                  {socials.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="w-10 h-10 rounded-xl bg-brand-900 hover:bg-warm-500 flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </a>
                  ))}
                </div>
              )}
              <LanguageSwitcher variant="pill" />
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="font-display font-bold text-white text-base mb-5">{t('footer.quickLinks')}</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-brand-200 hover:text-white transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="font-display font-bold text-white text-base mb-5">{t('footer.ourServices')}</h4>
              <ul className="space-y-3">
                {services.map((s) => (
                  <li key={s} className="text-[14px] text-brand-200">{s}</li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h4 className="font-display font-bold text-white text-base mb-5">{t('footer.reachUs')}</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 text-warm-400 shrink-0" />
                  <span className="text-[14px] text-brand-200 leading-[1.55]">
                    {s.addressLine}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-warm-400 shrink-0" />
                  <a href={`tel:${s.phoneE164}`} className="text-[15px] font-bold text-white hover:text-warm-400 transition-colors">
                    {s.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-warm-400 shrink-0" />
                  <a href={`mailto:${s.email}`} className="text-[14px] text-brand-200 hover:text-white transition-colors">
                    {s.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-warm-400 shrink-0" />
                  <span className="text-[14px] text-brand-200">{s.hoursText}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-brand-800 flex flex-col md:flex-row items-center justify-between gap-3 text-[13px] text-brand-300">
            <p>© {new Date().getFullYear()} {s.businessName}. {t('footer.rights')}</p>
            <div className="flex items-center gap-5">
              <a
                href="https://www.carboncrew.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                Crafted by
                <span className="font-semibold text-brand-100">Carbon Crew</span>
              </a>
              <Link href="/login" className="hover:text-white transition-colors">
                {t('footer.adminLogin')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
