import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";
import WelcomeSection from "@/components/home/WelcomeSection";
import WhatOffersSection from "@/components/home/WhatOffersSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import StatsBannerSection from "@/components/home/StatsBannerSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <PageBanner
          title="About Joyland Travel & Tours"
          subtitle="Trusted travel, Hajj & Umrah, visa consultancy, and overseas employment specialists based in Karachi, Pakistan."
          breadcrumb="About"
        />
        <WelcomeSection />
        <WhatOffersSection />
        <TestimonialsSection />
        <StatsBannerSection />
      </main>
      <Footer />
    </div>
  );
}
