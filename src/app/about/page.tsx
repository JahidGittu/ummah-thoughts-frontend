"use client";

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  BookOpen, Heart, Target, Shield, Users, Mail, Phone,
  MapPin, MessageSquare, PenTool, Send, GraduationCap,
  Landmark, Scale, ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RedLinesSection, CorrectionPolicy } from '@/components/about/RedLinesSection';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';

const About = () => {
  const { t, i18n } = useTranslation();
  const isBengali = i18n.language === 'bn';

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      toast.error(isBengali ? 'অনুগ্রহ করে নাম, ইমেইল এবং বার্তা পূরণ করুন' : 'Please fill in your name, email, and message');
      return;
    }
    try {
      const existing = JSON.parse(localStorage.getItem('ummahthoughts_inquiries') || '[]');
      existing.push({
        name: contactName.trim(),
        email: contactEmail.trim(),
        message: contactMessage.trim(),
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('ummahthoughts_inquiries', JSON.stringify(existing));
    } catch {
      // Ignore storage quota errors
    }
    toast.success(
      isBengali
        ? 'আপনার বার্তা গ্রহণ করা হয়েছে! আমাদের গবেষণা দল শীঘ্রই যোগাযোগ করবে।'
        : 'Message received! Our research team will follow up inshaAllah.'
    );
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  const sections = [
    {
      id: 'story',
      icon: BookOpen,
      titleEn: 'Our Story & Purpose',
      titleBn: 'আমাদের গল্প ও মূল উদ্দেশ্য',
      contentEn: 'Ummah Thoughts was founded to resolve everyday confusion and bitter disputes among ordinary Muslims on worship, aqeedah, social customs, and finance. Instead of fragmented social media arguments, we verify scholarly positions across respected mainstream Ahle Sunnah scholars—such as Dr. Abdullah Jahangir (rh.), Shaykh Ahmadullah, Mufti Abdul Malek, Mufti Mustaqunnabi Qasemi, and Dr. Enayetullah Abbasi—and present calm, actionable summaries.',
      contentBn: 'সাধারণ মুসলিমদের মধ্যে ইবাদত, আকীদা, অর্থনীতি ও সামাজিক প্রথা নিয়ে প্রতিনিয়ত যে ঝগড়া ও বিভ্রান্তি দেখা দেয়, তার শান্তিপূর্ণ ও প্রামাণিক সমাধান দিতেই উম্মাহ থটস-এর জন্ম। সামাজিক মাধ্যমে বিচ্ছিন্ন বিতর্কের বদলে আমরা ড. খন্দকার আবদুল্লাহ জাহাঙ্গীর (রহ.), শায়খ আহমাদুল্লাহ, মাওলানা মুফতি আবদুল মালেক, মুফতি মুস্তাকুন্নবী কাসেমী ও ড. এনায়েত উল্লাহ আব্বাসী সহ মূলধারার বিশ্বস্ত আলেমগণের মতামত যাচাই করে সহজ সারমর্ম তুলে ধরি।',
    },
    {
      id: 'philosophy',
      icon: Heart,
      titleEn: 'Our Philosophy',
      titleBn: 'আমাদের দর্শন',
      contentEn: 'We uphold three core principles: Clarity in Verified Rulings (separating consensus from valid ikhtilaf), Adab al-Ikhtilaf (zero takfeer or personal attacks on recognized Sunni scholars), and Dedicated Space for Islamic Governance (covering Shura and Siyasah Shariyyah thoroughly in its own menu section).',
      contentBn: 'আমাদের দর্শন তিনটি স্তম্ভের ওপর দাঁড়িয়ে: যাচাইকৃত স্পষ্টতা (ইজমা, জুমহুর ও বৈধ ইখতিলাফ আলাদা করা), আদাবুল ইখতিলাফ (স্বীকৃত আলেম ও মাযহাবের প্রতি পূর্ণ সম্মান এবং তাকফীরমুক্ত ভাষা), এবং ইসলামী শাসনব্যবস্থার জন্য আলাদা স্বতন্ত্র বিভাগ।',
    },
    {
      id: 'methodology',
      icon: Target,
      titleEn: 'Our Methodology (Manhaj)',
      titleBn: 'আমাদের পদ্ধতি (মানহাজ)',
      contentEn: 'Our methodology is firmly grounded in the Quran and Authentic Sunnah according to Ahlus Sunnah wal Jamaah. We appreciate all recognized Sunni fiqh traditions, avoid sectarianism, and support every summary with primary references and verified scholar lectures.',
      contentBn: 'আমাদের পদ্ধতি কুরআন ও সহীহ সুন্নাহ এবং আহলে সুন্নাহ ওয়াল জামাআতের মূলধারার বোঝাপড়ায় প্রোথিত। আমরা সকল স্বীকৃত ফিকহী মাযহাবকে সম্মান করি, সাম্প্রদায়িকতা বর্জন করি এবং প্রতিটি সারমর্মের সাথে প্রামাণিক দলীল ও আলেমদের বয়ান যুক্ত করি।',
    },
    {
      id: 'objectives',
      icon: Target,
      titleEn: 'Our Objectives',
      titleBn: 'আমাদের উদ্দেশ্য',
      points: [
        { en: 'Short-term: Provide verified answers to everyday Muslim disputes with scholar lectures', bn: 'স্বল্পমেয়াদী: দৈনন্দিন বিবাদমান মাসআলার আলেম-যাচাইকৃত সহজ সারমর্ম ও বয়ান পৌঁছে দেওয়া' },
        { en: 'Medium-term: Foster respectful Adab al-Ikhtilaf dialogue across communities', bn: 'মধ্যমেয়াদী: সমাজে তর্ক-কাদা ছোড়াছুড়ি বন্ধ করে আদব ও দলীলভিত্তিক সংলাপ গড়ে তোলা' },
        { en: 'Long-term: Preserve balanced sacred & governance knowledge for future generations', bn: 'দীর্ঘমেয়াদী: আগামী প্রজন্মের জন্য বিশুদ্ধ দ্বীনি ও শাসনতান্ত্রিক ইলমের নির্ভরযোগ্য আর্কাইভ সংরক্ষণ' },
      ],
    },
    {
      id: 'principles',
      icon: Shield,
      titleEn: 'Our Core Principles',
      titleBn: 'আমাদের মূলনীতি',
      points: [
        { en: 'Respect for all trusted Ahle Sunnah scholars and valid differing opinions', bn: 'আহলে সুন্নাহর সকল বিশ্বস্ত আলেম ও বৈধ মতভেদের প্রতি সম্মান' },
        { en: 'Evidence-based conclusions only — zero rumor or clickbait', bn: 'শুধুমাত্র কুরআন-সুন্নাহ ও প্রামাণিক দলীলভিত্তিক সিদ্ধান্ত' },
        { en: 'Avoid personal attacks, sectarian prejudice, and takfeer', bn: 'ব্যক্তিগত আক্রমণ, দলীয় গোঁড়ামি ও তাকফীর পরিহার' },
        { en: 'Complete transparency on consensus vs scholarly differences', bn: 'ইজমা ও ইখতিলাফের স্তর পাঠকের সামনে স্পষ্টভাবে তুলে ধরা' },
      ],
    },
  ];

  const teamMembers = [
    { roleEn: 'Trusted Scholar Panel', roleBn: 'বিশ্বস্ত আলেম প্যানেল', count: 5 },
    { roleEn: 'Fiqh & Hadith Researchers', roleBn: 'ফিকহ ও হাদীস গবেষক', count: 6 },
    { roleEn: 'Technical & Editorial Team', roleBn: 'প্রযুক্তি ও সম্পাদনা দল', count: 4 },
    { roleEn: 'Community Volunteers', roleBn: 'স্বেচ্ছাসেবক', count: 20 },
  ];

  const participationWays = [
    {
      icon: GraduationCap,
      href: '/archive',
      titleEn: 'Learner',
      titleBn: 'জ্ঞান অন্বেষণকারী',
      descEn: 'Explore verified Mas\'alas, watch scholar briefs, and grow in balanced Islamic knowledge.',
      descBn: 'এখনই শুরু করুন — আর্কাইভে যাচাইকৃত মাসআলা ও আলেমদের বয়ান দেখুন।',
    },
    {
      icon: PenTool,
      href: '/auth/register',
      titleEn: 'Contributor & Writer',
      titleBn: 'গবেষক ও লেখক হন',
      descEn: 'Help transcribe scholar lectures, verify primary references, and submit structured notes.',
      descBn: 'বয়ান সংকলন, দলীল যাচাই ও প্রামাণিক সারমর্ম প্রস্তুতে অবদান রাখুন।',
    },
    {
      icon: Scale,
      href: '/debates',
      titleEn: 'Structured Dialogue',
      titleBn: 'সংলাপে অংশ নিন',
      descEn: 'Read ongoing scholarly dialogues, submit respectful questions, and vote on argument clarity.',
      descBn: 'আদবের সাথে আলেমদের সংলাপ পড়ুন এবং যুক্তির স্পষ্টতায় মতামত দিন।',
    },
  ];

  return (
    <div className="min-h-screen bg-background">

      {/* Hero */}
      <section className="page-hero relative overflow-hidden border-b border-border/50">
        <SectionBackdrop
          pattern="stars"
          patternOpacityClass="opacity-35"
          arabicWatermark="كُنتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ"
        />
        <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="badge-islamic mb-5 hover:border-primary/50 transition-all">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {t('about.badge')}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
              {t('about.title')}
            </h1>
            <div className="w-16 h-0.5 rounded-full bg-secondary mx-auto mb-5" />
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {t('about.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Quote */}
      <section className="py-16 bg-primary/5 border-y border-border">
        <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="font-arabic text-3xl sm:text-4xl text-foreground mb-4 leading-relaxed">
              وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ
            </p>
            <p className="font-display text-xl italic text-muted-foreground mb-2">
              {isBengali
                ? '"তোমরা সৎকর্ম ও তাকওয়ায় পরস্পরকে সাহায্য কর"'
                : '"Cooperate in righteousness and piety"'
              }
            </p>
            <cite className="text-sm text-primary">
              — {isBengali ? 'সূরা আল-মায়িদাহ ৫:২' : 'Surah Al-Ma\'idah 5:2'}
            </cite>
          </motion.blockquote>
        </div>
      </section>

      {/* Main Sections */}
      <section className="py-20">
        <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-14">
            {sections.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="relative"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <section.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-foreground mb-4 mt-0">
                      {isBengali ? section.titleBn : section.titleEn}
                    </h2>
                    {section.contentEn && (
                      <p className="text-muted-foreground leading-relaxed m-0">
                        {isBengali ? section.contentBn : section.contentEn}
                      </p>
                    )}
                    {section.points && (
                      <ul className="space-y-3 mt-4 list-none ml-0 mb-0">
                        {section.points.map((point, idx) => (
                          <li key={idx} className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                            <span className="text-muted-foreground">
                              {isBengali ? point.bn : point.en}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="outline" className="mb-4">
              <Users className="w-4 h-4 mr-1" />
              {t('about.team')}
            </Badge>
            <h2 className="font-display text-3xl font-bold text-foreground m-0">
              {isBengali ? 'আমাদের প্যানেল ও দল' : 'Our Panel & Team'}
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-card rounded-xl border border-border p-6 text-center shadow-sm"
              >
                <p className="text-4xl font-display font-bold text-primary mb-2 mt-0">
                  {member.count}+
                </p>
                <p className="text-muted-foreground mb-0">
                  {isBengali ? member.roleBn : member.roleEn}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to Participate */}
      <section className="py-20">
        <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-4 mt-0">
              {isBengali ? 'অংশগ্রহণের উপায়' : 'Ways to Participate'}
            </h2>
            <p className="text-muted-foreground mb-0">
              {isBengali
                ? 'এই কল্যাণমূলক ইলমি কাজে আপনিও যুক্ত হতে পারেন'
                : 'Explore, verify, and engage meaningfully with verified Islamic knowledge'
              }
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {participationWays.map((way, index) => (
              <Link
                key={index}
                href={way.href}
                className="group bg-card rounded-2xl border border-border p-6 hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <way.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2 mt-0 group-hover:text-primary transition-colors">
                    {isBengali ? way.titleBn : way.titleEn}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {isBengali ? way.descBn : way.descEn}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                  {isBengali ? 'দেখুন' : 'Explore'}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-muted/30">
        <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <Badge variant="secondary" className="mb-4">{t('about.contact')}</Badge>
              <h2 className="font-display text-3xl font-bold text-foreground m-0">
                {isBengali ? 'যোগাযোগ ও মাসআলা প্রস্তাবনা' : 'Get in Touch & Suggest a Topic'}
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1 mt-0">
                      {isBengali ? 'ঠিকানা' : 'Address'}
                    </h3>
                    <p className="text-muted-foreground m-0">
                      {isBengali ? 'ঢাকা, বাংলাদেশ' : 'Dhaka, Bangladesh'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1 mt-0">
                      {isBengali ? 'ইমেইল' : 'Email'}
                    </h3>
                    <p className="text-muted-foreground m-0">info@ummahthoughts.org</p>
                    <p className="text-muted-foreground m-0">research@ummahthoughts.org</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1 mt-0">
                      {isBengali ? 'গবেষণা হেল্পডেস্ক' : 'Research Desk'}
                    </h3>
                    <p className="text-muted-foreground m-0">
                      {isBengali ? 'শনি – বৃহস্পতি · সকাল ১০টা – সন্ধ্যা ৬টা' : 'Sat – Thu · 10:00 AM – 6:00 PM BST'}
                    </p>
                  </div>
                </div>

                {/* Working Quick Navigation Icons */}
                <div className="flex flex-wrap gap-3 pt-4">
                  <Link href="/archive" aria-label={isBengali ? 'আর্কাইভ' : 'Archive'}>
                    <Button variant="outline" size="icon" title={isBengali ? 'আর্কাইভ' : 'Archive'}>
                      <BookOpen className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/scholars" aria-label={isBengali ? 'আলেম প্যানেল' : 'Scholars'}>
                    <Button variant="outline" size="icon" title={isBengali ? 'আলেম প্যানেল' : 'Scholars'}>
                      <Users className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/governance" aria-label={isBengali ? 'শাসনব্যবস্থা' : 'Governance'}>
                    <Button variant="outline" size="icon" title={isBengali ? 'শাসনব্যবস্থা' : 'Governance'}>
                      <Landmark className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/debates" aria-label={isBengali ? 'সংলাপ' : 'Debates'}>
                    <Button variant="outline" size="icon" title={isBengali ? 'সংলাপ' : 'Debates'}>
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.form
                onSubmit={handleContactSubmit}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl border border-border p-6 space-y-4 shadow-sm"
              >
                <div>
                  <label htmlFor="about-contact-name" className="block text-sm font-medium text-foreground mb-2">
                    {isBengali ? 'আপনার নাম' : 'Your Name'}
                  </label>
                  <input
                    id="about-contact-name"
                    name="name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="about-contact-email" className="block text-sm font-medium text-foreground mb-2">
                    {isBengali ? 'ইমেইল' : 'Email'}
                  </label>
                  <input
                    id="about-contact-email"
                    name="email"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="about-contact-message" className="block text-sm font-medium text-foreground mb-2">
                    {isBengali ? 'বার্তা বা জিজ্ঞাসা' : 'Message or Topic Suggestion'}
                  </label>
                  <textarea
                    id="about-contact-message"
                    name="message"
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                  />
                </div>
                <Button type="submit" className="w-full gap-2">
                  <Send className="w-4 h-4" />
                  {isBengali ? 'পাঠান' : 'Send Message'}
                </Button>
              </motion.form>
            </div>
          </div>
        </div>
      </section>

      {/* What We Will NEVER Do - Red Lines */}
      <RedLinesSection />

      {/* Review & Correction Policy */}
      <section className="py-16 bg-background">
        <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
          <CorrectionPolicy />
        </div>
      </section>
    </div>
  );
};

export default About;
