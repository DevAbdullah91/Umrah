import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";
import VisaProcessingSection from "@/components/home/VisaProcessingSection";
import HajjUmrahSection from "@/components/home/HajjUmrahSection";

export default function VisaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <PageBanner
          title="Visa Processing & Sacred Journeys"
          subtitle="Fast, reliable e-visa processing for Nepal, Malaysia, Turkey, UAE, Saudi Arabia, and dedicated Hajj & Umrah packages."
          breadcrumb="Visa"
        />
        <VisaProcessingSection />
        <HajjUmrahSection />
      </main>
      <Footer />
    </div>
  );
}
