import React from "react";
import { FAQ_ITEMS, RESORT_FACTS } from "../config/facts.config";
import { Preloader } from "../components/ui/Preloader";
import { HeroSplit } from "../components/sections/HeroSplit";
import { SolarLogoMarquee } from "../components/sections/SolarLogoMarquee";
import { EditorialOverview } from "../components/sections/EditorialOverview";
import { ShowcaseMarquee } from "../components/sections/ShowcaseMarquee";
import { AccommodationsPortfolio } from "../components/sections/AccommodationsPortfolio";
import { StatsCounters } from "../components/sections/StatsCounters";
import { ExperiencesPills } from "../components/sections/ExperiencesPills";
import { DifferentialsGrid } from "../components/sections/DifferentialsGrid";
import { ExperienceMosaic } from "../components/sections/ExperienceMosaic";
import { ReputationAndFaq } from "../components/sections/ReputationAndFaq";
import { CtaJourneyBanner } from "../components/sections/CtaJourneyBanner";
import { EditorialFooter } from "../components/sections/EditorialFooter";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.solardoforte.com.br";

export default function HomePage() {
  const resortSchema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: RESORT_FACTS.nome,
    url: SITE_URL,
    telephone: RESORT_FACTS.telefoneE164,
    email: RESORT_FACTS.emailReservas,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua dos Cravos, 139, Acesso Condomínio Samola, Praia da Lagoinha",
      addressLocality: "Ubatuba",
      addressRegion: "SP",
      postalCode: "11682-430",
      addressCountry: "BR",
    },
    sameAs: [
      RESORT_FACTS.redesSociais.instagram,
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Piscina ao ar livre com hidromassagem", value: true },
      { "@type": "LocationFeatureSpecification", name: "Cozinha equipada nos flats", value: true },
      { "@type": "LocationFeatureSpecification", name: "Ar-condicionado", value: true },
      { "@type": "LocationFeatureSpecification", name: "Jardim e terraço", value: true },
      { "@type": "LocationFeatureSpecification", name: "Churrasqueira e salão de jogos", value: true },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resortSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Preloader />
      <main id="conteudo-principal">
        <HeroSplit />
        <SolarLogoMarquee />
        <EditorialOverview />
        <ShowcaseMarquee />
        <AccommodationsPortfolio />
        <StatsCounters />
        <ExperiencesPills />
        <DifferentialsGrid />
        <ExperienceMosaic />
        <ReputationAndFaq />
        <CtaJourneyBanner />
      </main>
      <EditorialFooter />
    </>
  );
}
