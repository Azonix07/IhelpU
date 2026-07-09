'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MessageCircle, ChevronRight, MapPin, Clock, User, LogOut, LayoutDashboard, Shield, ChevronDown } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useTranslation } from '@/lib/i18n/context';
import { useSettings } from '@/components/settings/SettingsProvider';
import { useAuth } from '@/components/auth/SessionProvider';
import { cn } from '@/lib/utils';

const navConfig = [
  { href: '/', key: 'header.home' },
  { href: '/about', key: 'header.about' },
  { href: '/services', key: 'header.services' },
  { href: '/online-services', key: 'header.applyOnline', highlight: true },
  { href: '/tour-packages', key: 'header.tours' },
  { href: '/track', key: 'header.track' },
  { href: '/contact', key: 'header.contact' },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useTranslation();
  const s = useSettings();
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setAcctOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
    setAcctOpen(false);
    setMobileOpen(false);
    router.push('/');
    router.refresh();
  };

  const firstName = user?.name?.trim().split(' ')[0] || 'Account';
  const initial = (user?.name?.trim()[0] || 'U').toUpperCase();

  return (
    <>
      {/* ============= TOP INFO BAR ============= */}
      <div className="hidden md:block bg-gradient-to-r from-brand-950 via-brand-900 to-brand-950 text-brand-100 text-[12.5px]">
        <div className="container-x flex items-center justify-between h-9">
          <div className="flex items-center gap-5">
            <a
              href={`tel:${s.phoneE164}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-warm-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" /> {s.phoneDisplay}
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-brand-200">
              <MapPin className="w-3.5 h-3.5" /> {t('common.kodungallur')}
            </span>
            <span className="hidden xl:inline-flex items-center gap-1.5 text-brand-200">
              <Clock className="w-3.5 h-3.5" /> {t('common.workingHoursShort')}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              {t('common.openNow')}
            </span>
          </div>
        </div>
      </div>

      {/* ============= MAIN HEADER ============= */}
      <motion.header
        initial={false}
        animate={{ paddingTop: scrolled ? 8 : 12, paddingBottom: scrolled ? 8 : 12 }}
        className={cn(
          'sticky top-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-background/95 backdrop-blur-xl border-b border-border shadow-soft'
            : 'bg-background/85 backdrop-blur-md border-b border-transparent'
        )}
      >
        <div className="container-x flex items-center gap-3 xl:gap-5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 flex items-center justify-center text-white font-display font-extrabold text-[13px] shadow-md overflow-hidden ring-1 ring-brand-700/20">
              <span className="relative z-10 tracking-tight">IHY</span>
              <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-white/5 to-transparent" />
              <div className="absolute -inset-1 bg-gradient-to-tr from-warm-400/0 via-warm-400/0 to-warm-400/30 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="font-display font-bold text-[15px] text-foreground">I Help You</div>
              <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-semibold">
                Online Kendram
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-0.5">
            {navConfig.map((item) => {
              const active = pathname === item.href;
              const label = t(item.key);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative px-3 xl:px-3.5 py-2 rounded-xl text-[13.5px] xl:text-[14px] font-semibold transition-colors duration-200 whitespace-nowrap leading-none',
                    active
                      ? 'text-brand-700 dark:text-brand-300'
                      : 'text-foreground/70 hover:text-foreground hover:bg-muted/60',
                    item.highlight && !active && 'text-warm-600 dark:text-warm-400 hover:text-warm-700'
                  )}
                >
                  <span className="relative z-10 inline-flex items-center">
                    {label}
                    {item.highlight && (
                      <span className="ml-1.5 inline-flex items-center justify-center text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-gradient-to-br from-warm-500 to-warm-600 text-white shadow-sm">
                        New
                      </span>
                    )}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-xl bg-brand-50 dark:bg-brand-950/40 ring-1 ring-brand-500/15"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right-side controls */}
          <div className="flex items-center gap-2 shrink-0 ml-auto lg:ml-0">
            <LanguageSwitcher variant="pill" className="hidden sm:inline-flex" />
            <ThemeToggle />
            <a
              href={`https://wa.me/${s.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white transition-all shadow-sm hover:shadow-md hover:scale-[1.04] active:scale-95"
              aria-label={t('common.whatsappUs')}
              title={t('common.whatsappUs')}
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <Link
              href="/online-services"
              className="hidden md:inline-flex items-center justify-center gap-1.5 px-4 h-11 rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 hover:from-brand-600 hover:via-brand-700 hover:to-brand-800 text-white text-[13.5px] font-bold transition-all shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 whitespace-nowrap leading-none relative overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative">{t('header.applyOnline')}</span>
              <ChevronRight className="w-4 h-4 relative" />
            </Link>

            {/* Account */}
            {user ? (
              <div className="relative hidden md:block">
                <button
                  onClick={() => setAcctOpen((o) => !o)}
                  aria-label="Account menu"
                  aria-expanded={acctOpen}
                  className="inline-flex items-center gap-1.5 h-11 pl-1.5 pr-2.5 rounded-xl border-2 border-border hover:bg-muted transition-colors"
                >
                  <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white text-[12px] font-bold flex items-center justify-center">
                    {initial}
                  </span>
                  <span className="text-[13.5px] font-semibold max-w-[80px] truncate">{firstName}</span>
                  <ChevronDown className={cn('w-3.5 h-3.5 text-muted-foreground transition-transform', acctOpen && 'rotate-180')} />
                </button>
                <AnimatePresence>
                  {acctOpen && (
                    <>
                      <button className="fixed inset-0 z-40 cursor-default" aria-hidden onClick={() => setAcctOpen(false)} tabIndex={-1} />
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-56 z-50 rounded-2xl border border-border bg-card shadow-card-hover overflow-hidden py-1.5"
                      >
                        <div className="px-4 py-2.5 border-b border-border">
                          <div className="text-sm font-semibold truncate">{user.name}</div>
                          <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                        </div>
                        <Link href="/dashboard" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors">
                          <LayoutDashboard className="w-4 h-4 text-muted-foreground" /> Dashboard
                        </Link>
                        {user.role === 'admin' && (
                          <Link href="/admin" className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors">
                            <Shield className="w-4 h-4 text-brand-600" /> Admin Portal
                          </Link>
                        )}
                        <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors">
                          <LogOut className="w-4 h-4" /> Log out
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden md:inline-flex items-center gap-1.5 h-11 px-3 rounded-xl border-2 border-border text-[13.5px] font-semibold text-foreground/80 hover:text-foreground hover:bg-muted transition-colors"
              >
                <User className="w-4 h-4" /> Sign in
              </Link>
            )}

            <button
              aria-label={t('header.toggleMenu')}
              onClick={() => setMobileOpen((p) => !p)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border-2 border-border hover:bg-muted transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* ============= MOBILE NAV ============= */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed top-[60px] left-0 right-0 z-40 bg-background border-b border-border shadow-card overflow-hidden"
          >
            <nav className="container-x py-4 flex flex-col gap-1 max-h-[calc(100vh-100px)] overflow-y-auto">
              <div className="sm:hidden mb-2">
                <LanguageSwitcher variant="block" />
              </div>
              {navConfig.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center justify-between px-4 py-3.5 rounded-xl text-[15px] font-semibold transition-colors',
                    pathname === item.href
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300'
                      : 'text-foreground/80 hover:bg-muted'
                  )}
                >
                  <span>{t(item.key)}</span>
                  {item.highlight && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-warm-500 text-white">
                      {t('common.new')}
                    </span>
                  )}
                </Link>
              ))}
              {/* Account (mobile) */}
              <div className="pt-3 mt-2 border-t border-border flex flex-col gap-1">
                {user ? (
                  <>
                    <div className="px-4 py-2 text-xs text-muted-foreground">
                      Signed in as <span className="font-semibold text-foreground">{user.name}</span>
                    </div>
                    <Link href="/dashboard" className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-[15px] font-semibold text-foreground/80 hover:bg-muted">
                      <LayoutDashboard className="w-5 h-5" /> Dashboard
                    </Link>
                    {user.role === 'admin' && (
                      <Link href="/admin" className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-[15px] font-semibold text-brand-700 dark:text-brand-300 hover:bg-muted">
                        <Shield className="w-5 h-5" /> Admin Portal
                      </Link>
                    )}
                    <button onClick={handleLogout} className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-[15px] font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 text-left">
                      <LogOut className="w-5 h-5" /> Log out
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link href="/login" className="btn-outline btn-lg w-full">
                      <User className="w-4 h-4" /> Sign in
                    </Link>
                    <Link href="/signup" className="btn-primary btn-lg w-full">Sign up</Link>
                  </div>
                )}
              </div>

              <div className="pt-3 mt-2 border-t border-border flex flex-col gap-2">
                <a href={`tel:${s.phoneE164}`} className="btn-primary btn-lg w-full">
                  <Phone className="w-5 h-5" /> {t('common.callUs')}: {s.phoneDisplay}
                </a>
                <a href={`https://wa.me/${s.whatsapp}`} className="btn-success btn-lg w-full">
                  <MessageCircle className="w-5 h-5" /> {t('common.whatsappUs')}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
