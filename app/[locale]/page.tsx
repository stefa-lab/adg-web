import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/hero";
import { WhyChooseUs } from "@/components/why-choose-us";
import { BackOffice } from "@/components/back-office";
import { OurPurpose } from "@/components/our-purpose";
import { ServicesSection } from "@/components/services-section";
import { StatsSection } from "@/components/stats-section";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // Junto con el mismo aviso en el layout, permite que esta página se genere
  // una sola vez al compilar en vez de renderizarse en cada visita.
  setRequestLocale((await params).locale);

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
