'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import {
  Flame,
  ArrowRight,
  BookOpen,
  MessageSquare,
  Quote,
  Scale,
  Clock,
  Users,
  BookMarked,
  Landmark,
  Shield,
  HelpCircle,
  FileText,
  Share2,
  Eye,
  Presentation,
  FileSpreadsheet,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { SectionBackdrop } from '@/components/shared/SectionBackdrop';
import { BriefModalViewer } from '@/components/shared/BriefModalViewer';
import { shareBriefItem, type BriefDetailItem } from '@/lib/shareBrief';
import { ARCHIVE_DISCUSSIONS } from '@/data/archiveData';

const GOVERNANCE_FEATURED_IDS = [13, 11, 12, 10, 8, 6];

/**
 * Editorial Debates Hub & Topic Spotlight: pulls live governance discussions
 * from the archive alongside scholarly spotlight & concise topic chips.
 */
export function GovernanceDebatesHub() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';

  const debates = GOVERNANCE_FEATURED_IDS.map((id) =>
    ARCHIVE_DISCUSSIONS.find((d) => d.id === id)
  ).filter((d): d is NonNullable<typeof d> => Boolean(d));

  const scholars = [
    { nameEn: 'Imam Ibn Taymiyyah (rh.)', nameBn: 'ইমাম ইবনে তাইমিয়া (রহ.)' },
    { nameEn: 'Imam Al-Ghazali (rh.)', nameBn: 'ইমাম আল-গাজ্জালী (রহ.)' },
    { nameEn: 'Mufti Muhammad Taqi Usmani', nameBn: 'মুফতি মুহাম্মদ তাকি উসমানী' },
  ];

  const categories = [
    { icon: Scale, titleKey: 'categories.justice.title', count: 87, href: '/archive?category=shura' },
    { icon: Clock, titleKey: 'categories.gradualism.title', count: 45, href: '/archive?category=gradualism' },
    { icon: Users, titleKey: 'categories.unity.title', count: 62, href: '/archive?category=ikhtilaf' },
    { icon: BookMarked, titleKey: 'categories.methodology.title', count: 93, href: '/methodology' },
    { icon: Landmark, titleKey: 'categories.state.title', count: 56, href: '/archive?category=democracy' },
    { icon: Shield, titleKey: 'categories.doubts.title', count: 78, href: '/archive' },
  ];

  return (
    <section className="relative overflow-hidden py-14 border-b border-border/70">
      <SectionBackdrop
        pattern="arabesque"
        patternOpacityClass="opacity-40"
        arabicWatermark="يُؤْتِي الْحِكْمَةَ مَن يَشَاءُ"
      />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Top Row: Live Governance Archive Feed + Tadarruj Spotlight */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Real Hairline Editorial Feed (7 cols) */}
          <div className="lg:col-span-7 bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="px-6 py-4 bg-muted/35 border-b border-border/80 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {isBn ? 'আর্কাইভ থেকে নির্বাচিত' : 'From The Debate Archive'}
                </span>
                <h2 className="font-display text-lg sm:text-xl font-bold text-foreground m-0">
                  {isBn ? 'সিয়াসাহ ও ইসলামী রাজনীতি বিষয়ক মূল বিতর্কসমূহ' : 'Core Governance & Economic Debates'}
                </h2>
              </div>
              <Link
                href="/archive"
                className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
              >
                {isBn ? 'সব দেখুন' : 'View All'}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-border/70">
              {debates.map((item) => (
                <Link
                  key={item.id}
                  href={`/archive?id=${item.id}`}
                  className="group block p-5 sm:px-6 hover:bg-muted/25 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="secondary"
                        className="text-[10px] font-bold bg-primary/10 text-primary border-primary/20"
                      >
                        {isBn ? item.categoryBn : item.category}
                      </Badge>
                      <span className="text-[11px] text-muted-foreground">
                        {isBn ? item.dateBn : item.date}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-secondary">
                      {item.references} {isBn ? 'টি দলীল' : 'Refs'}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors mt-0 mb-1.5 leading-snug">
                    {isBn ? item.titleBn : item.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-2">
                    {isBn ? item.excerptBn : item.excerptEn}
                  </p>
                  <span className="text-xs font-semibold text-primary inline-flex items-center gap-1">
                    {isBn ? 'পূর্ণ সংলাপ ও দলীল পড়ুন' : 'Read full exchange & evidence'}
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Spotlight & Scholarly Anchors (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-card rounded-2xl border border-border p-6 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-semibold">
                <Flame className="w-3.5 h-3.5" />
                {t('featuredTopic.badge')}
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground m-0">
                {isBn ? 'ক্রমান্বয়ে বাস্তবায়নের প্রজ্ঞা (তাদরীজ)' : 'The Wisdom of Gradual Implementation'}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-0">
                {isBn
                  ? 'সমাজের প্রস্তুতি ও অর্থনৈতিক বাস্তবতা বিবেচনায় শরিয়াহর ভেতরে থেকেই ধাপে ধাপে সংস্কার—মদ নিষিদ্ধকরণের তিন ধাপ এবং উমর ইবনে আব্দুল আজিজ (রহ.)-এর শাসননীতির আলোকে।'
                  : 'Understanding prophetic phased reform strictly within Shariah bounds, exemplified by the three stages of prohibiting alcohol and Caliph Umar ibn Abdul Aziz (rh.).'}
              </p>

              <div className="flex flex-wrap gap-5 pt-1 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span>
                    <strong className="text-foreground">12</strong> {t('featuredTopic.evidences')}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  <span>
                    <strong className="text-foreground">28</strong> {t('featuredTopic.discussions')}
                  </span>
                </div>
              </div>

              <Link href="/archive?id=11" className="block pt-1">
                <Button size="sm" className="w-full gap-2 rounded-xl">
                  {t('featuredTopic.readMore')}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Cited Scholars List */}
            <div className="bg-card rounded-2xl border border-border p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3.5">
                <Quote className="w-4 h-4 text-secondary" />
                <h4 className="font-display text-sm font-bold text-foreground m-0 uppercase tracking-wider">
                  {t('featuredTopic.scholarOpinions')}
                </h4>
              </div>

              <div className="divide-y divide-border/70">
                {scholars.map((s) => (
                  <Link
                    key={s.nameEn}
                    href="/scholars"
                    className="flex items-center justify-between py-2.5 group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                        {(isBn ? s.nameBn : s.nameEn).charAt(0)}
                      </span>
                      <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        {isBn ? s.nameBn : s.nameEn}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Concise Category Navigation Strip (replaces 6-card grid) */}
            <div className="bg-card rounded-2xl border border-border p-5 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-3">
                {t('categories.badge')}
              </span>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.titleKey}
                    href={cat.href}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted/45 border border-border/80 hover:border-primary/45 hover:bg-primary/10 text-xs font-medium text-foreground transition-colors"
                  >
                    <cat.icon className="w-3.5 h-3.5 text-primary" />
                    <span>{t(cat.titleKey)}</span>
                    <span className="text-[10px] font-bold text-muted-foreground">({cat.count})</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Combined 9-Point Charter FAQ & Quick Verified Briefs Strip.
 */
export function GovernanceChartersAndBriefs() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [openItems, setOpenItems] = useState<string[]>(['gov-faq-0', 'gov-faq-1']);
  const [modalItem, setModalItem] = useState<BriefDetailItem | null>(null);

  const faqs = [
    {
      qEn: '1. Question: Is participation by Islamist parties in the current democratic system an ideological deviation?',
      qBn: '১. প্রশ্ন: বর্তমান গণতান্ত্রিক ব্যবস্থায় ইসলামপন্থী দলের অংশগ্রহণ কি আদর্শিক বিচ্যুতি?',
      aEn: 'Answer: By core principle, Khilafah or Shariah is the ultimate objective in Islam. However, in the present context, so that state power does not fall into the hands of extreme anti-Islamic or oppressive forces, many participate in this system as Hikmah (strategy). Yet remember: participating in the system never means sacrificing one’s ideals. Strategy exists to reach the destination—never to change the destination.',
      aBn: 'উত্তর: মূলনীতি অনুযায়ী ইসলামে খিলাফাহ বা শরীয়াহই চূড়ান্ত লক্ষ্য। তবে বর্তমান প্রেক্ষাপটে ক্ষমতা যাতে চরম ইসলামবিদ্বেষী বা জালিমদের হাতে না যায়, সেজন্য অনেকে \'হেকমত\' বা কৌশল হিসেবে এই সিস্টেমে অংশ নেন। তবে মনে রাখতে হবে, সিস্টেমে অংশগ্রহণ করা মানে আদর্শ বিসর্জন দেওয়া নয়। কৌশল হবে গন্তব্যে পৌঁছানোর জন্য, গন্তব্য পরিবর্তনের জন্য নয়।',
      href: '/archive?id=6',
    },
    {
      qEn: '2. Question: Should public demand be prioritized in order to gain political popularity?',
      qBn: '২. প্রশ্ন: রাজনৈতিক জনপ্রিয়তা পাওয়ার জন্য জনগণের চাহিদাকে কি অগ্রাধিকার দিতে হবে?',
      aEn: 'Answer: Softening ideals for popularity may be a victory for politics, but never a victory for Islam. An Islamic leader’s task is not chasing people’s whims, rather molding public aspirations into the framework of Shariah. Prophets were not initially popular; people gradually trusted them because they stood firm upon principle. If a leader hesitates to speak truth out of fear of losing popularity, he is merely an ordinary person swept along by the crowd.',
      aBn: 'উত্তর: জনপ্রিয়তার জন্য আদর্শকে নমনীয় করা রাজনীতির বিজয় হতে পারে, কিন্তু ইসলামের বিজয় নয়। একজন ইসলামী নেতার কাজ মানুষের চাহিদার পেছনে দৌড়ানো নয়, বরং মানুষের চাহিদাকে শরীয়াহর ছাঁচে ঢালাই করা। নবী-রাসূলগণ শুরুতে জনপ্রিয় ছিলেন না; আদর্শের ওপর অটল থাকার কারণেই মানুষ ধীরে ধীরে তাঁদের ওপর আস্থা এনেছে। নেতা যদি জনপ্রিয়তার ভয়ে সত্য বলতে সংকুচিত হন, তবে তিনি জনস্রোতে ভেসে যাওয়া একজন সাধারণ মানুষ মাত্র।',
      href: '/archive?id=10',
    },
    {
      qEn: '3. Question: Is "waiting for the right time" necessary for governing a state?',
      qBn: '৩. প্রশ্ন: রাষ্ট্র পরিচালনার জন্য \'সময়ের অপেক্ষা\' করা কি জরুরি?',
      aEn: 'Answer: Time is certainly needed, yet that time must be invested in Social Reformation. If a leader endorses or normalizes anti-Shariah acts in the name of taking time, he is actually building an anti-Islamic environment. Even if the driver does not drive at high speed right now, the steering wheel must always remain pointed toward the right destination.',
      aBn: 'উত্তর: অবশ্যই সময় লাগে, তবে সেই সময়টা ব্যয় হতে হবে সমাজ সংস্কারে (Social Reformation)। নেতা যদি সময় নেওয়ার নামে শরীয়াহবিরোধী কাজকে সমর্থন দেন বা সেগুলোকে স্বাভাবিক (Normalize) করে ফেলেন, তবে তিনি মূলত ইসলামবিরোধী পরিবেশই তৈরি করছেন। ড্রাইভার গাড়ি এখনই হাই-স্পিডে না চালালেও স্টিয়ারিং যেন সবসময় সঠিক গন্তব্যের দিকেই থাকে।',
      href: '/archive?id=11',
    },
    {
      qEn: '4. Question: Is laxity regarding personal practice and Hijab acceptable from an Islamic leader?',
      qBn: '৪. প্রশ্ন: একজন ইসলামী নেতার ব্যক্তিগত আমল ও পর্দা নিয়ে শিথিলতা কি গ্রহণযোগ্য?',
      aEn: 'Answer: No, this is unacceptable in any way. A leader’s speech, personal deeds, and political agenda must always point toward Shariah. If someone meant to be the role model or Amir of Muslims himself endorses haram acts or immodesty, the moral foundation of his politics collapses. Personal Taqwa is what distinguishes him from ordinary politicians.',
      aBn: 'উত্তর: না, এটি কোনোভাবেই গ্রহণযোগ্য নয়। নেতার বক্তব্য, ব্যক্তিগত আমল এবং রাজনৈতিক এজেন্ডা যেন সবসময় শরীয়াহর দিকেই নির্দেশ করে। যিনি মুসলমানদের আইডল বা আমীর হবেন, তিনি নিজেই যদি হারাম কাজ বা বেপর্দা হওয়াকে সমর্থন করেন, তবে তাঁর রাজনীতির নৈতিক ভিত্তি নষ্ট হয়ে যায়। নেতার ব্যক্তিগত তাকওয়াই তাকে সাধারণ নেতা থেকে আলাদা করে।',
      href: '/archive?id=10',
    },
    {
      qEn: '5. Question: What is Islam’s stance on safeguarding non-Muslims’ rights? Does it require loosening one’s own faith?',
      qBn: '৫. প্রশ্ন: অমুসলিমদের অধিকার রক্ষায় ইসলামের অবস্থান কী? এতে কি নিজের আদর্শ শিথিল করা প্রয়োজন?',
      aEn: 'Answer: Islam guarantees complete security of life and property for non-Muslims. However, keeping them safe never means hiding one’s own religious identity or rulings (such as Hijab and worship). Non-Muslims enjoy stronger security under just Islamic governance than under so-called secularism. Establishing impartial justice (Insaf) is the greatest gift for them—never sacrificing one’s own creed.',
      aBn: 'উত্তর: ইসলাম অমুসলিমদের জান-মালের পূর্ণ নিরাপত্তার নিশ্চয়তা দেয়। তবে তাদের খুশি করার মানে এই নয় যে, নিজের ধর্মীয় পরিচয় বা বিধান (যেমন: পর্দা, আমল) লুকিয়ে রাখতে হবে। ইসলামী শাসনব্যবস্থায় একজন অমুসলিম যতটা নিরাপদ বোধ করবেন, তথাকথিত সেকুলার ব্যবস্থায় ততটা নয়। ইনসাফ বা ন্যায়বিচার প্রতিষ্ঠা করাই তাদের জন্য সবচেয়ে বড় উপহার, নিজের আদর্শ বিসর্জন দেওয়া নয়।',
      href: '/archive?id=8',
    },
    {
      qEn: '6. Question: How does political compromise affect grassroots workers?',
      qBn: '৬. প্রশ্ন: রাজনৈতিক আপস বা \'কম্প্রোমাইজ\' করলে কর্মীদের ওপর কী প্রভাব পড়ে?',
      aEn: 'Answer: When a leader compromises on core ideals, ordinary workers fall into confusion and begin thinking, "Perhaps this is modern Islam." Consequently, even if power comes after a long time, there is no ideological society standing behind—only a crowd of opportunists terrified at the very mention of Shariah.',
      aBn: 'উত্তর: নেতা যখন আদর্শের প্রশ্নে আপস করেন, তখন সাধারণ কর্মীরা দ্বিধায় পড়ে যায়। তারা মনে করতে শুরু করে, \'হয়তো এটাই আধুনিক ইসলাম\'। এর ফলে দীর্ঘ সময় পর যখন ক্ষমতা আসবে, তখন দেখা যাবে পেছনে কোনো আদর্শিক সমাজ নেই, বরং একদল সুবিধাবাদী মানুষ তৈরি হয়েছে যারা শরীয়াহর কথা শুনলে নিজেরাই ভয় পায়।',
      href: '/archive?id=11',
    },
    {
      qEn: '7. Question: Under pressure of circumstances, where is the boundary of adopting "strategy"?',
      qBn: '৭. প্রশ্ন: পরিস্থিতির চাপে \'কৌশল\' অবলম্বনের সীমানা কতটুকু হওয়া উচিত?',
      aEn: 'Answer: Moving slowly or exercising tact when needed is permissible, yet mixing truth (Haqq) with falsehood (Batil) is forbidden. A driver may slow down due to dense fog (that is strategy), yet he cannot drive the wrong way under the excuse of fog! Forgetting the destination or displeasing Allah to please people can never be Islamic political policy.',
      aBn: 'উত্তর: সময়ের প্রয়োজনে ধীরে চলা বা কৌশল অবলম্বন করা জায়েজ আছে, কিন্তু হক আর বাতিলকে মিশিয়ে ফেলা জায়েজ নেই। ড্রাইভার কুয়াশার কারণে গাড়ি ধীরে চালাতে পারেন (এটি কৌশল), কিন্তু কুয়াশার অজুহাতে তিনি তো আর উল্টো পথে গাড়ি চালাতে পারেন না! কৌশলের দোহাই দিয়ে গন্তব্য ভুলে যাওয়া বা মানুষকে খুশি করতে গিয়ে আল্লাহকে নারাজ করা ইসলামী রাজনীতির নীতি হতে পারে না।',
      href: '/archive?id=11',
    },
    {
      qEn: '8. Question: Is implementing Islam feasible in a geopolitical and economic reality like Bangladesh?',
      qBn: '৮. প্রশ্ন: বাংলাদেশের মতো ভূ-রাজনৈতিক ও অর্থনৈতিক বাস্তবতায় ইসলাম কি বাস্তবায়ন সম্ভব?',
      aEn: 'Answer: Islam does not mean severing ties with other countries. At the beginning of the Madinah state, the Messenger of Allah (ﷺ) conducted treaties and trade with non-Muslim states and tribes. In modern economics, we must move from "dependency" toward "mutual partnership." If we build a corruption-free, skilled administration, the outside world will willingly trade with us. Moral resolve in leadership makes meeting international challenges achievable.',
      aBn: 'উত্তর: ইসলাম মানেই অন্য দেশের সাথে সম্পর্ক ছিন্ন করা নয়। রাসুলুল্লাহ (সা.) মদিনা রাষ্ট্রের শুরুতে অমুসলিম রাষ্ট্র ও গোত্রগুলোর সাথে চুক্তি ও ব্যবসা করেছেন। আধুনিক অর্থনীতিতে \'নির্ভরশীলতা\' কমিয়ে \'পারস্পরিক অংশীদারিত্বে\' যেতে হবে। যদি আমরা একটি দুর্নীতিমুক্ত ও দক্ষ প্রশাসন গড়তে পারি, তবে বহির্বিশ্ব আমাদের সাথে ব্যবসা করতে বাধ্য হবে। নেতৃত্বের নৈতিক দৃঢ়তা থাকলে আন্তর্জাতিক চ্যালেঞ্জ মোকাবিলা করা সম্ভব।',
      href: '/archive?id=13',
    },
    {
      qEn: '9. Question: What should be the priority of a conscious believer at election time?',
      qBn: '৯. প্রশ্ন: ভোটের সময় একজন সচেতন মুমিনের অগ্রাধিকার কী হওয়া উচিত?',
      aEn: 'Answer: First, resisting vote-riggers and oppressors is our duty. Second, supporting the party or leader closest to Islam whose ultimate objective is transparent. In choosing leadership, priority belongs to the one strongest in Islamic knowledge and uncompromising toward Shariah.\n\nBottom Line: The core duty of leadership is calling people out of darkness into light. If under the excuse of "the system" the leader himself blends into darkness, such politics will fail to transform society.',
      aBn: 'উত্তর: প্রথমত, ভোট চোর বা জালিমদের প্রতিহত করা আমাদের দায়িত্ব। দ্বিতীয়ত, এমন দলকে বা নেতাকে সমর্থন করা যারা ইসলামের সবচেয়ে কাছাকাছি এবং যাদের লক্ষ্য পরিষ্কার। নেতা নির্বাচনের ক্ষেত্রে যার ইসলামের জ্ঞান বেশি এবং যিনি শরীয়াহর প্রতি আপসহীন, তাকেই অগ্রাধিকার দেওয়া উচিত।\n\nসারকথা: নেতৃত্বের মূল কাজ হলো জনগণকে অন্ধকার থেকে আলোর দিকে ডাকা। যদি সিস্টেমের দোহাই দিয়ে নেতা নিজেই অন্ধকারের সাথে মিশে যান, তবে সেই রাজনীতি সমাজকে পরিবর্তন করতে ব্যর্থ হবে।',
      href: '/archive?id=6',
    },
  ];

  const resources: (BriefDetailItem & { icon: typeof FileText; metaEn: string; metaBn: string })[] = [
    {
      id: 'guide-islamic-governance',
      icon: FileText,
      type: 'Guide',
      titleEn: 'Guide to Islamic Political Thought',
      titleBn: 'ইসলামী রাজনৈতিক চিন্তার নির্দেশিকা',
      descEn: 'Foundational introduction to Shura, justice, and statehood.',
      descBn: 'শূরা, ন্যায়বিচার ও রাষ্ট্রীয় মূলনীতির বিস্তৃত পরিচিতি।',
      verdictEn: 'Scholarly Consensus',
      verdictBn: 'মূলধারার ঐকমত্য',
      metaEn: 'Study Brief · Verified',
      metaBn: 'যাচাইকৃত সারমর্ম · স্টাডি নোট',
      pointsEn: [
        'Allah’s Sovereignty (Hakimiyyah) balanced with human accountability (Amanah).',
        'Mandatory role of Shura (consultation) and justice over authoritarianism.',
        'Protection of the five core objectives (Maqasid al-Shariah).',
      ],
      pointsBn: [
        'আল্লাহর সার্বভৌমত্বের (হাকিমিয়্যাহ) অধীনে শাসকের দায়িত্বশীলতা ও আমানতদারিতা।',
        'ইসলামী রাষ্ট্রে শূরা (পরামর্শ) এবং নাগরিকদের ন্যায়বিচার নিশ্চিত করা বাধ্যতামূলক।',
        'মাকাসিদ আশ-শরীয়াহ বা পাঁচটি মৌলিক কল্যাণ (দ্বীন, প্রাণ, বুদ্ধি, বংশ, সম্পদ) সংরক্ষণ।',
      ],
      refsEn: [
        'Al-Ahkam al-Sultaniyyah (Imam Al-Mawardi)',
        'Al-Siyasah al-Shariyyah (Ibn Taymiyyah)',
      ],
      refsBn: [
        'ইমাম আল-মাওয়ার্দী (রহ.) — আল-আহকামুস সুলতানিয়্যাহ',
        'ইমাম ইবনে তাইমিয়া (রহ.) — আস-সিয়াসাতুশ শরইয়্যাহ',
      ],
    },
    {
      id: 'khilafah-objectives',
      icon: Presentation,
      type: 'Brief',
      titleEn: 'Khilafah: Principles & Objectives',
      titleBn: 'খিলাফাহ: মূলনীতি ও উদ্দেশ্যসমূহ',
      descEn: 'Historical forms versus permanent Shariah objectives.',
      descBn: 'ঐতিহাসিক কাঠামো বনাম শরীয়াহর স্থায়ী উদ্দেশ্যসমূহ।',
      verdictEn: 'Usul & Context',
      verdictBn: 'উসূল ও প্রেক্ষাপট',
      metaEn: 'Study Brief · Historical',
      metaBn: 'যাচাইকৃত সারমর্ম · ঐতিহাসিক',
      pointsEn: [
        'Distinguish permanent Shariah goals (justice, security) from administrative forms.',
        'Rule of law applies equally to rulers and ordinary citizens.',
        'Consensus of classical jurists on avoiding civil bloodshed and chaos.',
      ],
      pointsBn: [
        'শরীয়াহর স্থায়ী উদ্দেশ্য (ন্যায়বিচার ও নিরাপত্তা) এবং পরিবর্তনশীল প্রশাসনিক কাঠামোর পার্থক্য।',
        'শাসক ও সাধারণ নাগরিক সকলের জন্য আইনের শাসন ও জবাবদিহিতা সমানভাবে প্রযোজ্য।',
        'রাষ্ট্র পরিচালনার প্রশ্নে গৃহযুদ্ধ ও ফিতনা পরিহারে ক্লাসিক্যাল ফকীহগণের ঐকমত্য।',
      ],
      refsEn: ['Muqaddimah (Ibn Khaldun)', 'Ghiyath al-Umam (Imam Al-Juwayni)'],
      refsBn: ['ইবনে খালদুন (রহ.) — মুকাদ্দিমাহ', 'ইমাম আল-জুওয়াইনী (রহ.) — গিয়াসুল উমাম'],
    },
    {
      id: 'gradual-implementation-study',
      icon: BookOpen,
      type: 'Paper',
      titleEn: 'Gradual Implementation (Tadrij)',
      titleBn: 'তাদরীজ বা ধাপে ধাপে বাস্তবায়ন',
      descEn: 'Scholarly study on reform, readiness, and avoiding fitnah.',
      descBn: 'সমাজের প্রস্তুতি ও ফিতনা এড়িয়ে সংস্কারের ফিকহী নীতি।',
      verdictEn: 'Prophetic Methodology',
      verdictBn: 'নবীসুলভ প্রজ্ঞা',
      metaEn: 'Study Paper · Methodology',
      metaBn: 'প্রামাণিক প্রবন্ধ · পদ্ধতি',
      pointsEn: [
        'Three-stage Quranic prohibition of intoxicants shows wisdom of gradual reform.',
        'Prioritize core faith, moral character, and social education before coercive rules.',
        'Balance Maslahah (public benefit) against Mafsadah (greater harm).',
      ],
      pointsBn: [
        'তিন ধাপে মদ নিষিদ্ধকরণ সমাজের প্রস্তুতি অনুযায়ী ধাপে ধাপে সংস্কারের উজ্জ্বল দৃষ্টান্ত।',
        'বলপ্রয়োগের পূর্বে ঈমান, নৈতিক চরিত্র ও গণশিক্ষার ভিত্তি মজবুত করা জরুরি।',
        'যেকোনো পদক্ষেপে ফলাফল (মাসলাহাত বনাম মাফসাদাত) বিবেচনা করা ফিকহী দায়িত্ব।',
      ],
      refsEn: ['Sahih al-Bukhari (Kitab al-Tafsir)', 'Ilam al-Muwaqqiin (Ibn al-Qayyim)'],
      refsBn: ['সহীহ আল-বুখারী (কিতাবুত তাফসীর)', 'ইবনুল কাইয়্যিম (রহ.) — ইলামুল মুয়াক্কিঈন'],
    },
    {
      id: 'quranic-verses-governance',
      icon: FileSpreadsheet,
      type: 'Reference',
      titleEn: 'Quranic Verses on Governance',
      titleBn: 'শাসন সম্পর্কিত কুরআনের আয়াত',
      descEn: 'Curated index of verses on justice, trust, and Shura.',
      descBn: 'ন্যায়বিচার, আমানত ও শূরা সম্পর্কিত আয়াতের তালিকা।',
      verdictEn: 'Primary Text Index',
      verdictBn: 'কুরআনিক রেফারেন্স',
      metaEn: 'Reference · Quran',
      metaBn: 'যাচাইকৃত রেফারেন্স · কুরআন',
      pointsEn: [
        'Surah An-Nisa 4:58 — Fulfilling public trusts and judging with justice.',
        'Surah Ash-Shura 42:38 — Mutual consultation (Shura) in collective affairs.',
        'Surah Al-Maidah 5:8 — Upholding fairness even toward opponents.',
      ],
      pointsBn: [
        'সূরা আন-নিসা ৪:৫৮ — যোগ্য ব্যক্তির হাতে আমানত অর্পণ ও ন্যায়বিচার প্রতিষ্ঠা।',
        'সূরা আশ-শূরা ৪২:৩৮ — সমষ্টিগত বিষয়ে পারস্পরিক পরামর্শের (শূরা) নীতি।',
        'সূরা আল-মায়িদাহ ৫:৮ — প্রতিপক্ষের ক্ষেত্রেও ন্যায় ও ইনসাফ থেকে বিচ্যুত না হওয়া।',
      ],
      refsEn: ['Tafsir Ibn Kathir', 'Maarif-ul-Quran (Mufti Muhammad Shafi)'],
      refsBn: ['তাফসীর ইবনে কাসীর', 'মাআরিফুল কুরআন (মুফতি মুহাম্মদ শফী রহ.)'],
    },
    {
      id: 'strategic-limits-role-model',
      icon: Shield,
      type: 'Ethics Brief',
      titleEn: 'Strategic Limits & Role-Model Leadership',
      titleBn: 'কৌশলের সীমা ও রোল-মডেল নেতৃত্ব',
      descEn: 'The Steering & Fog analogy: why gradualism never normalizes forbidden compromises.',
      descBn: 'ড্রাইভার কুয়াশায় ধীরে চালাবে, উল্টো পথে নয়—কেন আমির কেবল প্রশাসক নন, রোল মডেল।',
      verdictEn: 'Principle Over Hype',
      verdictBn: 'আদর্শিক সীমারেখা',
      metaEn: 'Study Brief · Analogies & Adab',
      metaBn: 'যাচাইকৃত সারমর্ম · উপমা ও আদর্শ',
      pointsEn: [
        'Drive slowly in dense fog (Hikmah / Tadrij), yet keep the steering wheel pointed strictly at the goal.',
        'Amir = Role Model (Surah as-Saff 61:2): compromising personal Taqwa turns followers into opportunists.',
        'Sustain selfless grassroots reform for Allah even if political victory takes a hundred years.',
      ],
      pointsBn: [
        'কুয়াশার অজুহাতে ধীরে চলা যায়, কিন্তু স্টিয়ারিং উল্টো দিকে ঘোরানো বা গন্তব্য ভুলে যাওয়া যায় না।',
        'আমির শুধু প্রশাসক নন, তিনি রোল মডেল (সূরা আস-সাফ ৬১:২); নেতা আপস করলে কর্মীরা সুবিধাবাদী হয়।',
        'এমপি-মন্ত্রীগীরির মোহে নয়—শত বছরেও ক্ষমতা না পেলেও নিঃস্বার্থভাবে সত্যের পথ তৈরি করে যাওয়া।',
      ],
      refsEn: ['Surah As-Saff 61:2 · Seerah of Makkah', 'Tirmidhi 2414 (Seeking Allah’s Pleasure)'],
      refsBn: ['সূরা আস-সাফ ৬১:২ · মক্কী জীবনের আপসহীনতা', 'সুনানে তিরমিযী: ২৪১৪ · মানুষের বদলে আল্লাহর সন্তুষ্টি'],
    },
    {
      id: 'umar-shura-minority-justice',
      icon: Scale,
      type: 'Accountability',
      titleEn: 'Umar’s Justice, Shura & Civic Minority Rights',
      titleBn: 'উমর (রা.)-এর ইনসাফ, শূরা ও সংখ্যালঘু অধিকার',
      descEn: 'Holding governors’ families to law, open Shura councils, and non-Muslim civic safety.',
      descBn: 'শাসকের সন্তানের জবাবদিহিতা, পরিবারতন্ত্রের বদলে শূরা এবং অমুসলিম নাগরিকদের পূর্ণ সুরক্ষা।',
      verdictEn: 'Prophetic & Rashidun Precedent',
      verdictBn: 'খেলাফতে রাশেদার নজির',
      metaEn: 'Study Brief · Accountability',
      metaBn: 'যাচাইকৃত সারমর্ম · জবাবদিহিতা',
      pointsEn: [
        'Caliph Umar (RA) held the governor of Egypt’s son accountable: nobody stands above Shariah justice.',
        'Evaluate any group by 3 rules: Right Ideal, Moral/Scholarly Leadership, and Majlis-e-Shura Accountability.',
        'Guarantee full civic protection and trade partnerships (Madinah precedent) without diluting Aqeedah.',
      ],
      pointsBn: [
        'হযরত উমর (রা.) কর্তৃক মিশরের গভর্নরের ছেলের বিচার: আদর্শ ঠিক থাকলে কেউ আইনের ঊর্ধ্বে নয়।',
        '৩ মানদণ্ড: সঠিক আদর্শ, সৎ-জ্ঞানী নেতৃত্ব এবং পরিবারতন্ত্রমুক্ত মজলিসে শূরার জবাবদিহিতা।',
        'মদিনা রাষ্ট্রের কূটনীতি: অমুসলিমদের পূর্ণ নাগরিক সুরক্ষা, তবে শিরকী উৎসবে অংশগ্রহণ ছাড়াই ইনসাফ।',
      ],
      refsEn: ['Al-Bidayah wan-Nihayah (Caliph Umar RA)', 'Surah Ash-Shura 42:38 · Surah Al-Mumtahanah 60:8'],
      refsBn: ['আল-বিদায়া ওয়ান-নিহায়া (হযরত উমর রা.-এর ইনসাফ)', 'সূরা আশ-শূরা ৪২:৩৮ · সূরা মুমতাহিনা ৬০:৮'],
    },
  ];

  const allKeys = faqs.map((_, idx) => `gov-faq-${idx}`);
  const allExpanded = openItems.length === faqs.length;

  return (
    <section className="relative overflow-hidden py-14 bg-muted/20">
      <SectionBackdrop
        pattern="arch"
        patternOpacityClass="opacity-35"
        arabicWatermark="فَاسْأَلُوا أَهْلَ الذِّكْرِ"
      />

      <div className="max-w-11/12 mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        {/* Part A: 9-Point Charter Q&A */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 pb-4 border-b border-border/80">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-2">
                <HelpCircle className="w-3.5 h-3.5" />
                {isBn ? 'হুবহু ৯-দফা প্রশ্নোত্তর ও সারকথা' : 'Complete 9-Point Q&A Charter'}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground m-0">
                {isBn
                  ? 'ইসলামী রাজনীতি ও নেতৃত্ব: আদর্শিক অবস্থান বনাম কৌশলগত বাস্তবতা'
                  : 'Islamic Politics & Leadership: Ideological Standpoint vs Strategic Reality'}
              </h2>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpenItems(allExpanded ? [] : allKeys)}
              className="rounded-full text-xs shrink-0"
            >
              {allExpanded
                ? isBn
                  ? 'সব সংক্ষিপ্ত করুন'
                  : 'Collapse All'
                : isBn
                ? 'সব ৯টি প্রশ্ন খুলুন'
                : 'Expand All 9 Q&As'}
            </Button>
          </div>

          <Accordion
            type="multiple"
            value={openItems}
            onValueChange={setOpenItems}
            className="bg-card rounded-2xl border border-border divide-y divide-border/70 shadow-sm overflow-hidden"
          >
            {faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`gov-faq-${idx}`} className="border-0 px-6">
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-4 text-sm sm:text-base">
                  {isBn ? faq.qBn : faq.qEn}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/90 pb-5 leading-relaxed whitespace-pre-line text-sm">
                  <p className="mb-3">{isBn ? faq.aBn : faq.aEn}</p>
                  <Link
                    href={faq.href || '/archive'}
                    className="inline-flex items-center gap-1 text-primary text-xs font-semibold hover:underline"
                  >
                    {t('faq.readMore')}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Part B: Compact Verified Study Briefs Index Strip */}
        <div>
          <div className="divider-islamic mb-10">
            <div className="divider-islamic-line" />
            <div className="divider-islamic-diamond" />
            <div className="divider-islamic-line" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary block mb-1">
                {isBn ? 'সংক্ষিপ্ত সারমর্ম নোট' : 'Verified Study Briefs'}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground m-0">
                {isBn ? 'এক নজরে শাসনব্যবস্থার সারমর্ম ও দলীল নোট' : 'Quick Governance Briefs'}
              </h3>
            </div>
            <Link href="/archive" className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1">
              {t('resources.viewAll')}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm divide-y divide-border/70 md:divide-y-0 md:grid md:grid-cols-2 lg:grid-cols-3">
            {resources.map((res, idx) => (
              <div
                key={res.id}
                className={`p-5 flex flex-col justify-between gap-4 border-border/70 ${
                  idx % 3 !== 2 ? 'lg:border-r' : ''
                } ${idx < 3 ? 'lg:border-b' : ''}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <res.icon className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-[11px] font-semibold text-muted-foreground">
                        {isBn ? res.metaBn : res.metaEn}
                      </span>
                    </div>
                    <Badge variant="outline" className="text-[10px]">
                      {res.type}
                    </Badge>
                  </div>
                  <h4 className="font-display text-base font-bold text-foreground m-0">
                    {isBn ? res.titleBn : res.titleEn}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-0">
                    {isBn ? res.descBn : res.descEn}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <Button
                    variant="default"
                    size="sm"
                    className="gap-1.5 h-8 text-xs flex-1 rounded-lg"
                    onClick={() => setModalItem(res)}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {isBn ? 'দেখুন' : 'View'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 h-8 text-xs rounded-lg"
                    onClick={() => shareBriefItem(res, isBn)}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    {isBn ? 'শেয়ার' : 'Share'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BriefModalViewer item={modalItem} isBn={isBn} onClose={() => setModalItem(null)} />
    </section>
  );
}
