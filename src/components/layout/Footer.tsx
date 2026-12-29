'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { BookOpen, Mail, Heart, ArrowUpRight, ShieldCheck, Landmark, Users } from 'lucide-react';
import { DateDisplay } from '@/components/shared/DateDisplay';

export const Footer = () => {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [email, setEmail] = useState('');

  const links = {
    archive: [
      { name: t('footer.allDiscussions'), href: '/archive' },
      { name: t('nav.governance'), href: '/governance' },
      { name: t('footer.debates'), href: '/debates' },
      { name: t('nav.scholars'), href: '/scholars' },
    ],
    resources: [
      { name: t('footer.aboutUs'), href: '/about' },
      { name: t('footer.methodology'), href: '/methodology' },
      { name: t('nav.tools'), href: '/tools' },
      { name: t('nav.battles'), href: '/battles' },
    ],
  };

  const quickLinks = [
    { icon: ShieldCheck, label: isBn ? 'যাচাই পদ্ধতি' : 'Verification Standard', href: '/methodology' },
    { icon: Users, label: isBn ? 'আলেম প্যানেল' : 'Scholar Panel', href: '/scholars' },
    { icon: Landmark, label: isBn ? 'ইসলামী শাসনব্যবস্থা' : 'Islamic Governance', href: '/governance' },
  ];

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      toast.error(isBn ? 'অনুগ্রহ করে একটি সঠিক ইমেইল দিন' : 'Please enter a valid email address');
      return;
    }
    try {
      const list: string[] = JSON.parse(localStorage.getItem('ummahthoughts_newsletter') || '[]');
      if (!list.includes(email.trim().toLowerCase())) {
        list.push(email.trim().toLowerCase());
        localStorage.setItem('ummahthoughts_newsletter', JSON.stringify(list));
      }
    } catch {
      // Ignore storage quota errors
    }
    toast.success(
      isBn
        ? 'আপনার ইমেইল সংরক্ষিত হয়েছে — নতুন যাচাইকৃত সারমর্ম প্রকাশিত হলে জানানো হবে।'
        : 'Subscribed! You will receive new verified scholarly summaries.'
    );
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none islamic-pattern" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent" />

      <div className="relative max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-14">
          {/* Brand Block */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-primary-foreground/10 flex items-center justify-center ring-1 ring-primary-foreground/15 group-hover:bg-primary-foreground/15 transition-all">
                <BookOpen className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-primary-foreground m-0">Ummah Thoughts</h3>
                <p className="text-primary-foreground/60 text-[10px] tracking-widest uppercase mb-0">
                  {t('app.tagline')}
                </p>
              </div>
            </Link>

            <p className="text-primary-foreground/75 leading-relaxed text-sm max-w-sm">
              {t('footer.description')}
            </p>

            <p className="font-arabic text-lg text-primary-foreground/55 leading-relaxed" dir="rtl">
              وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ
            </p>

            <div className="p-3.5 rounded-xl bg-primary-foreground/6 border border-primary-foreground/10 inline-block">
              <DateDisplay
                date={new Date()}
                showDualCalendar
                className="text-primary-foreground/90 [&_span]:text-primary-foreground/85 [&_svg]:text-primary-foreground/75 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {quickLinks.map(({ icon: Icon, label, href }) => (
                <Link key={label} href={href} aria-label={label} title={label}>
                  <motion.span
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary-foreground/8 hover:bg-primary-foreground/16 border border-primary-foreground/10 hover:border-primary-foreground/20 transition-all"
                  >
                    <Icon className="w-4 h-4 text-primary-foreground/80" />
                  </motion.span>
                </Link>
              ))}
              <a
                href="mailto:contact@ummahthoughts.org"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-foreground/8 hover:bg-primary-foreground/16 border border-primary-foreground/10 hover:border-primary-foreground/20 transition-all text-sm text-primary-foreground/80 hover:text-primary-foreground"
              >
                <Mail className="w-3.5 h-3.5" />
                {t('common.getInTouch')}
              </a>
            </div>
          </div>

          {/* Archive Links */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-base text-primary-foreground/95 tracking-tight mt-0">
              {t('footer.archive')}
            </h4>
            <ul className="space-y-2.5 list-none ml-0 mb-0">
              {links.archive.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-primary-foreground/65 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-base text-primary-foreground/95 tracking-tight mt-0">
              {t('footer.resources')}
            </h4>
            <ul className="space-y-2.5 list-none ml-0 mb-0">
              {links.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-primary-foreground/65 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter CTA */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-base text-primary-foreground/95 tracking-tight mt-0">
              {t('footer.stayUpdated')}
            </h4>
            <p className="text-sm text-primary-foreground/65 leading-relaxed">
              {t('footer.newsletterDesc')}
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                {t('auth.email')}
              </label>
              <input
                id="footer-newsletter-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                autoComplete="email"
                className="w-full px-4 py-2.5 rounded-xl bg-primary-foreground/8 border border-primary-foreground/15 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary-foreground/35 transition-all"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-primary-foreground/15 hover:bg-primary-foreground/25 border border-primary-foreground/20 text-sm font-medium text-primary-foreground transition-all cursor-pointer"
              >
                {t('footer.subscribe')}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/55">
          <p className="mb-0">© {new Date().getFullYear()} {t('footer.copyright')}</p>
          <p className="flex items-center gap-1.5 mb-0">
            {isBn ? 'উম্মাহর ঐক্যের জন্য' : 'Built with'}{' '}
            <Heart className="w-3 h-3 text-secondary" fill="currentColor" />{' '}
            {isBn ? 'ভালোবাসায় নির্মিত' : 'for the Ummah'}
          </p>
          <p className="font-arabic text-base text-primary-foreground/40 mb-0">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </div>
      </div>
    </footer>
  );
};
