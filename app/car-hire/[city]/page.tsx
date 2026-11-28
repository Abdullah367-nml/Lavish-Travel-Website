import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCities,
  getCityBySlug,
  getSelfDriveVehicles,
  getToursByDestination,
  getTransferRoutesBySlugs,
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
    title: `Luxury Self-Drive Car & 4x4 Hire in ${city.name} (${city.airportCode})`,
    description: `Self-drive luxury car, SUV and 4x4 rental in ${city.name}, ${city.province}. Comprehensive insurance, unlimited-kilometre options, delivered directly to your hotel or ${city.airportName} (${city.airportCode}).`,
    alternates: { canonical: `/car-hire/${slug}` },
  };
}

export default async function CarHireCityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = await getCityBySlug(slug);
  if (!city) notFound();

  const [vehicles, routes, tourLists] = await Promise.all([
    // Only vehicles the customer can actually drive themselves.
    getSelfDriveVehicles(city.name),
    getTransferRoutesBySlugs(city.transferRouteSlugs),
    Promise.all(city.nearbyDestinationSlugs.map((s) => getToursByDestination(s))),
  ]);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Car Hire", href: "/car-hire" },
    { label: city.name, href: `/car-hire/${slug}` },
  ];

  const faqs = city.carHireFaqs ?? [];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={serviceJsonLd({
          name: `Luxury Self-Drive Car Hire in ${city.name}`,
          serviceType: "Luxury Car Rental",
          description: city.carHireIntro,
          url: `/car-hire/${slug}`,
          areaServed: [city.name, ...city.areasCovered],
        })}
      />
      {faqs.length > 0 && <JsonLd data={faqJsonLd(faqs)} />}
      <CityServicePage
        service="car-hire"
        city={city}
        vehicles={vehicles}
        routes={routes}
        tours={tourLists.flat()}
      />
    </>
  );
}
