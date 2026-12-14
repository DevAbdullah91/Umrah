import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import OverseasEmploymentSection from "@/components/home/OverseasEmploymentSection";
import WelcomeSection from "@/components/home/WelcomeSection";
import BannerCarouselSection from "@/components/home/BannerCarouselSection";
import UltimateTravelSection from "@/components/home/UltimateTravelSection";
import HajjUmrahSection from "@/components/home/HajjUmrahSection";
import InternationalDestinationsSection from "@/components/home/InternationalDestinationsSection";
import PromoBannersSection from "@/components/home/PromoBannersSection";
import WhatOffersSection from "@/components/home/WhatOffersSection";
import VisaProcessingSection from "@/components/home/VisaProcessingSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import StatsBannerSection from "@/components/home/StatsBannerSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <OverseasEmploymentSection />
        <WelcomeSection />
        <BannerCarouselSection />
        <UltimateTravelSection />
        <HajjUmrahSection />
        <InternationalDestinationsSection />
        <PromoBannersSection />
        <WhatOffersSection />
        <VisaProcessingSection />
        <TestimonialsSection />
        <StatsBannerSection />
      </main>
      <Footer />
    </div>
  );
}
