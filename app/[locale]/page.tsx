import { Hero } from "@/components/hero";
import { WhyChooseUs } from "@/components/why-choose-us";
import { BackOffice } from "@/components/back-office";
import { OurPurpose } from "@/components/our-purpose";
import { ServicesSection } from "@/components/services-section";
import { StatsSection } from "@/components/stats-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <BackOffice />
      <OurPurpose />
      <ServicesSection />
      <StatsSection />
    </>
  );
}
