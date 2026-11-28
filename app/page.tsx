import type { Metadata } from "next";
import {
  getAggregateRating,
  getFeaturedTours,
  getReviews,
  getServices,
  getVehicles,
} from "@/lib/data";
import { JsonLd } from "@/components/shared/json-ld";
import { faqJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";
import { Hero } from "@/components/home/hero";
import { ServiceCards } from "@/components/home/service-cards";
import { FeaturedTours } from "@/components/home/featured-tours";
import { TrustBand } from "@/components/home/trust-band";
import { FleetPreview } from "@/components/home/fleet-preview";
import { FinalCta } from "@/components/home/final-cta";
import { Testimonials } from "@/components/home/testimonials";
import { FeaturedAfrica } from "@/components/home/featured-africa";
import {
  HOME_FAQS,
  SouthAfricaPlanningGuide,
} from "@/components/home/south-africa-planning-guide";

/**
 * Content comes from Supabase and an admin can change it at any time, so this
 * page is revalidated rather than frozen at build time. 60 seconds is a
 * deliberate compromise: an admin edit shows up on the public site within a
 * minute, while normal visitors are still served a cached page rather than
 * hitting the database on every request.
 */
export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Private Tours, Safaris & Airport Transfers in South Africa | Lavish Travels & Tours",
  description:
    "South African travel agency in Cape Town offering private sightseeing tours, Big Five safaris, flight-tracked airport transfers (CPT, JNB & DUR), executive chauffeur hire and luxury self-drive car rental.",
  alternates: { canonical: "/" },
  keywords: [
    "Travel agency in South Africa",
    "Best travel agency in Cape Town",
    "South Africa tour packages",
    "Cape Town sightseeing tours",
    "Private tours in South Africa",
    "Airport transfers in Cape Town",
    "OR Tambo airport transfers",
    "South Africa holiday packages",
    "Luxury travel services in South Africa",
    "Private chauffeur Cape Town",
    "Stellenbosch wine tours",
    "Garden Route tour packages",
    "Kruger National Park safari packages",
    "Lavish Travels & Tours",
  ],
};

export default async function HomePage() {
  const [services, featuredTours, fleet, reviews, aggregate] =
    await Promise.all([
      getServices(),
      getFeaturedTours(3),
      getVehicles(),
      getReviews(3),
      getAggregateRating(),
    ]);

  return (
    <>
      <JsonLd data={organizationJsonLd(aggregate)} />
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={faqJsonLd(HOME_FAQS)} />

      <Hero />
      <ServiceCards services={services} />
      <FeaturedTours tours={featuredTours} />
      <TrustBand />
      <FleetPreview vehicles={fleet.slice(0, 3)} />
      {/* Iconic African destinations — curated highlights for international visitors */}
      <FeaturedAfrica />
      <SouthAfricaPlanningGuide />
      <Testimonials reviews={reviews} aggregate={aggregate} />
      <FinalCta />
    </>
  );
}
