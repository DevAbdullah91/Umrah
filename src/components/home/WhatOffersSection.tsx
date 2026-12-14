const OFFERS = [
  {
    icon: "/images/d03d24b3eba8a98c.svg",
    title: "Book & Travel With Confidence",
    description:
      "Book your next adventure with confidence through Joyland Travel & Tours. Our expertise ensures seamless journeys, leaving you free to explore worry-free.",
  },
  {
    icon: "/images/3e5ce389af807bfe.svg",
    title: "Locally Based guides",
    description:
      "Experience authenticity with locally based guides from Joyland Travel & Tours. Immerse yourself in culture and discover hidden gems with expert insights.",
  },
  {
    icon: "/images/50178cf3b49ac28c.svg",
    title: "Built Support Local Communities",
    description:
      "Support local communities while exploring the world with Joyland Travel & Tours. Every journey with us contributes to sustainable tourism and meaningful local engagement.",
  },
  {
    icon: "/images/656c53462d9efdd0.svg",
    title: "Satisfaction Guarantee",
    description:
      "Experience peace of mind with our satisfaction guarantee at Joyland Travel & Tours. Your happiness is our priority, ensuring every trip exceeds your expectations.",
  },
  {
    icon: "/images/3c02919e001da14c.svg",
    title: "Book & Travel With Confidence",
    description:
      "Book and travel with confidence with Joyland Travel & Tours. Our trusted expertise ensures worry-free adventures, tailored just for you.",
  },
  {
    icon: "/images/0fde3e938e8a5e49.svg",
    title: "Sustainability And Travel.",
    description:
      "Embrace sustainability in travel with Joyland Travel & Tours. Discover eco-conscious journeys that leave a positive impact on both destinations and communities.",
  },
];

export default function WhatOffersSection() {
  return (
    <section className="w-full bg-white pt-[120px] pb-[40px]">
      <div className="max-w-[1280px] mx-auto px-[24px] lg:px-[82px]">
        {/* Heading */}
        <div className="max-w-[705px] mx-auto text-center">
          <h2 className="font-['Rubik',sans-serif] font-semibold text-[38px] leading-[45.6px] text-[#100c08]">
            What Joyland Offers
          </h2>
          <p className="font-['Jost',sans-serif] font-bold text-[17px] leading-[30.6px] tracking-[0.51px] text-[#787878] pt-[15px]">
            Discover unique and personalized travel experiences with Joyland
            Travel &amp; Tours. Tailored itineraries and expert guidance await
            your next adventure.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] mt-[50px]">
          {OFFERS.map((offer, idx) => (
            <div
              key={`${offer.title}-${idx}`}
              className="bg-white border border-[#100c081a] rounded-[5px] px-[20px] py-[30px] flex flex-col items-start hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-[15px]">
                <img
                  src={offer.icon}
                  alt=""
                  className="w-[65px] h-[57px] object-contain shrink-0"
                />
                <h3 className="font-['Rubik',sans-serif] font-bold text-[23px] leading-[27.6px] tracking-[0.69px] text-[#100c08] capitalize">
                  {offer.title}
                </h3>
              </div>
              <p className="font-['Jost',sans-serif] font-bold text-[15px] leading-[28.5px] tracking-[0.45px] text-[#787878] pt-[25px]">
                {offer.description}
              </p>
            </div>
          ))}
        </div>

        {/* Rating Bar */}
        <div className="mt-[45px] flex flex-wrap items-center justify-center gap-[10px]">
          <span className="font-['Rubik',sans-serif] font-semibold text-[18px] leading-[22px] text-[#100c08]">
            Excellent!
          </span>
          <div className="flex items-center gap-[4px]">
            {[0, 1, 2, 3, 4].map((star) => (
              <img
                key={star}
                src="/images/49a7082af5eacd40.svg"
                alt="Star"
                className="w-[21px] h-[20px]"
              />
            ))}
          </div>
          <p className="font-['Jost',sans-serif] font-bold text-[15px] leading-[20px] text-[#787878] px-[10px]">
            5.0 Rating out of 5.0 based on{" "}
            <span className="underline">245354 reviews</span>
          </p>
          <img
            src="/images/09541478d43c5ace.svg"
            alt="Trustpilot"
            className="w-[114px] h-[24px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
