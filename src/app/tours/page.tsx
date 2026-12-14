import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";
import UltimateTravelSection from "@/components/home/UltimateTravelSection";
import InternationalDestinationsSection from "@/components/home/InternationalDestinationsSection";
import PromoBannersSection from "@/components/home/PromoBannersSection";

export default function ToursPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <PageBanner
          title="Explore Domestic & International Tours"
          subtitle="Discover curated tour packages across Pakistan's northern valleys, Thailand, Dubai, Malaysia, Turkey, and Sri Lanka."
          breadcrumb="Tours"
        />
        <UltimateTravelSection />
        <InternationalDestinationsSection />
        <PromoBannersSection />
      </main>
      <Footer />
    </div>
  );
}
