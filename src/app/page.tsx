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
import { SolarTestimonials } from "../components/sections/SolarTestimonials";
import { DifferentialsGrid } from "../components/sections/DifferentialsGrid";
import { ExperienceMosaic } from "../components/sections/ExperienceMosaic";
import { ReputationAndFaq } from "../components/sections/ReputationAndFaq";
import { CtaJourneyBanner } from "../components/sections/CtaJourneyBanner";
import { EditorialFooter } from "../components/sections/EditorialFooter";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://itamambuca.com.br";

export default function HomePage() {
  const resortSchema = {
    "@context": "https://schema.org",
    "@type": "Resort",
    name: RESORT_FACTS.nome,
    url: SITE_URL,
    telephone: RESORT_FACTS.telefoneE164,
    email: RESORT_FACTS.emailReservas,
    starRating: {
      "@type": "Rating",
      ratingValue: "4",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "R. Manoel Soares da Silva, 755 - Praia de Itamambuca",
      addressLocality: "Ubatuba",
      addressRegion: "SP",
      postalCode: "11696-406",
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RESORT_FACTS.geo.lat,
      longitude: RESORT_FACTS.geo.lng,
    },
    sameAs: [
      RESORT_FACTS.redesSociais.instagram,
      RESORT_FACTS.redesSociais.facebook,
      RESORT_FACTS.redesSociais.youtube,
      RESORT_FACTS.redesSociais.tiktok,
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Acesso pé na areia", value: true },
      { "@type": "LocationFeatureSpecification", name: "Duas piscinas em temperatura ambiente", value: true },
      { "@type": "LocationFeatureSpecification", name: "SPA ArmaZen", value: true },
      { "@type": "LocationFeatureSpecification", name: "Restaurante Taioba", value: true },
      { "@type": "LocationFeatureSpecification", name: "Centro Náutico no Rio Itamambuca", value: true },
      { "@type": "LocationFeatureSpecification", name: "Complexo Esportivo (Beach Tennis e Tênis)", value: true },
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
        <SolarTestimonials />
        <DifferentialsGrid />
        <ExperienceMosaic />
        <ReputationAndFaq />
        <CtaJourneyBanner />
      </main>
      <EditorialFooter />
    </>
  );
}
