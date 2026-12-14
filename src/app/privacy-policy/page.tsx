import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <PageBanner
          title="Privacy Policy"
          subtitle="How Joyland Travel & Tours protects your personal and travel information."
          breadcrumb="Privacy Policy"
        />
        <section className="max-w-[820px] mx-auto px-[24px] py-[70px] space-y-[16px] font-['Jost',sans-serif] text-[16px] leading-[28px] text-[#787878]">
          <p>
            Joyland Travel &amp; Tours respects your privacy and is committed to
            safeguarding the personal details you provide when booking tours,
            applying for visas, or inquiring about Hajj and Umrah packages.
          </p>
          <p>
            Information collected is used solely to process travel
            reservations, visa applications, and customer support inquiries.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
