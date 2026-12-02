import homepageData from '../data/homepageData.json';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import CourseCatalogueSection from '../components/CourseCatalogueSection';
import CategoriesSection from '../components/CategoriesSection';
import LearnersViewingSection from '../components/LearnersViewingSection';
import WhyLearnovaSection from '../components/WhyLearnovaSection';
import LearnerStoriesSection from '../components/LearnerStoriesSection';
import PromoCardsSection from '../components/PromoCardsSection';
import CtaBannerSection from '../components/CtaBannerSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9FC] text-[#14141B]">
      <Navbar data={homepageData.navbar} />
      <main className="flex-1">
        <HeroSection data={homepageData.hero} stats={homepageData.stats} />
        <CourseCatalogueSection data={homepageData.catalogue} />
        <CategoriesSection data={homepageData.topCategories} />
        <LearnersViewingSection data={homepageData.learnersViewing} />
        <WhyLearnovaSection data={homepageData.whyLearnova} />
        <LearnerStoriesSection data={homepageData.learnerStories} />
        <PromoCardsSection data={homepageData.promoCards} />
        <CtaBannerSection data={homepageData.ctaBanner} />
      </main>
      <Footer data={homepageData.footer} />
    </div>
  );
}
