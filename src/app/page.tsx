import { HeroSection } from '@/components/home/HeroSection';
import { ScholarPanelSection } from '@/components/home/ScholarPanelSection';
import { FeaturedTopic } from '@/components/home/FeaturedTopic';
import { HowToUseGuide } from '@/components/home/HowToUseGuide';
import { FoundationsGrid } from '@/components/home/FoundationsGrid';
import { FeaturedCategories } from '@/components/home/FeaturedCategories';
import { AudienceSection } from '@/components/home/AudienceSection';
import { LearningLevelSelector } from '@/components/home/LearningLevelSelector';
import { DailyWisdom } from '@/components/home/DailyWisdom';
import { FAQSection } from '@/components/home/FAQSection';
import { DownloadableResources } from '@/components/home/DownloadableResources';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ScholarPanelSection />
      <FeaturedTopic />
      <HowToUseGuide />
      <FoundationsGrid />
      <FeaturedCategories />
      <AudienceSection />
      <LearningLevelSelector />
      <DailyWisdom />
      <FAQSection />
      <DownloadableResources />
    </>
  );
}
