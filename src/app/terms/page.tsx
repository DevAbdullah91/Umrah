import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <PageBanner
          title="Terms & Conditions"
          subtitle="Booking terms, cancellation policies, and travel guidelines for Joyland Travel & Tours."
          breadcrumb="Terms & Conditions"
        />
        <section className="max-w-[820px] mx-auto px-[24px] py-[70px] space-y-[16px] font-['Jost',sans-serif] text-[16px] leading-[28px] text-[#787878]">
          <p>
            All tour packages, Hajj &amp; Umrah arrangements, and visa services
            offered by Joyland Travel &amp; Tours are subject to availability
            and applicable embassy, airline, and hotel regulations.
          </p>
          <p>
            For assistance with rescheduling or modifying your trip, please
            contact our team at +92 334 3761321 or info@joylandtravels.com.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
