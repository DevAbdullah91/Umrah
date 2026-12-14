import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";
import OverseasEmploymentSection from "@/components/home/OverseasEmploymentSection";
import WhatOffersSection from "@/components/home/WhatOffersSection";

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <PageBanner
          title="Overseas Employment Services"
          subtitle="Connecting skilled professionals with rewarding international opportunities, complete with Saudi attestation, visa processing, and relocation support."
          breadcrumb="Overseas Employment"
        />
        <OverseasEmploymentSection />
        <WhatOffersSection />
      </main>
      <Footer />
    </div>
  );
}
