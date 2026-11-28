import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCities,
  getCityBySlug,
  getToursByDestination,
  getTransferRoutesBySlugs,
  getVehicles,
} from "@/lib/data";
import { CityServicePage } from "@/components/cities/city-service-page";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/structured-data";

type Props = { params: Promise<{ city: string }> };

export async function generateStaticParams() {
  const cities = await getCities();
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = await getCityBySlug(slug);
  if (!city) return {};

  return {
    title: `Private Chauffeur Service in ${city.name} — Executive Driver & Transfers`,
    description: `Book a private chauffeur in ${city.name}, ${city.province}. Executive Mercedes-Benz sedans, V-Class vans and PDP-certified driver-guides for airport transfers (${city.airportCode}), corporate travel and sightseeing tours.`,
    alternates: { canonical: `/chauffeur/${slug}` },
  };
}

export default async function ChauffeurCityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = await getCityBySlug(slug);
  if (!city) notFound();

  const [vehicles, routes, tourLists] = await Promise.all([
    getVehicles({ city: city.name }),
    getTransferRoutesBySlugs(city.transferRouteSlugs),
    Promise.all(city.nearbyDestinationSlugs.map((s) => getToursByDestination(s))),
  ]);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Chauffeur Hire", href: "/chauffeur" },
    { label: city.name, href: `/chauffeur/${slug}` },
  ];

  const faqs = city.chauffeurFaqs ?? [];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={serviceJsonLd({
          name: `Private Chauffeur Service in ${city.name}`,
          serviceType: "Executive Chauffeur Service",
          description: city.chauffeurIntro,
          url: `/chauffeur/${slug}`,
          areaServed: [city.name, ...city.areasCovered],
        })}
      />
      {faqs.length > 0 && <JsonLd data={faqJsonLd(faqs)} />}
      <CityServicePage
        service="chauffeur"
        city={city}
        vehicles={vehicles}
        routes={routes}
        tours={tourLists.flat()}
      />
    </>
  );
}
