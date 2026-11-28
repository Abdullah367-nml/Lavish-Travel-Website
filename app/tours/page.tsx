import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { getDestinations, getTours } from "@/lib/data";
import { TourCard } from "@/components/shared/tour-card";
import {
  ToursCatalogue,
  type PreRenderedTourItem,
} from "@/components/tours/tours-catalogue";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  itemListJsonLd,
  serviceJsonLd,
} from "@/lib/structured-data";
import { FaqList } from "@/components/shared/faq-list";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "South Africa Tour Packages, Cape Town Sightseeing Tours & Big Five Safaris",
  description:
    "Book private guided tours and multi-day holiday packages across South Africa — Cape Town & Table Mountain, Cape Peninsula penguins, Stellenbosch Winelands, Garden Route, Kruger National Park and Victoria Falls.",
  alternates: { canonical: "/tours" },
  keywords: [
    "South Africa tour packages",
    "Cape Town sightseeing tours",
    "Private tours in South Africa",
    "South Africa holiday packages",
    "Cape Peninsula private tour",
    "Stellenbosch wine tours from Cape Town",
    "Big Five safari day trip Cape Town",
    "Garden Route multi-day tours",
    "Kruger National Park safari packages",
  ],
};

const TOURS_FAQS = [
  {
    question: "Are all of your Cape Town and South Africa tours private?",
    answer:
      "Yes. All of our sightseeing day tours and chauffeured multi-day packages are exclusively private for your booking party. You travel in a luxury air-conditioned vehicle with your own dedicated local driver-guide, allowing flexible start times and unhurried stops.",
  },
  {
    question: "Where do your Cape Town sightseeing tours pick up and drop off?",
    answer:
      "Complimentary door-to-door pickup and drop-off are included from any hotel, guesthouse, Airbnb, or cruise terminal in Cape Town (V&A Waterfront, City Bowl, Sea Point, Clifton, Camps Bay, Constantia) or directly from Cape Town International Airport (CPT).",
  },
  {
    question: "Can we combine multiple Cape Town day tours into a 3-day or 4-day holiday package?",
    answer:
      "Absolutely. Our 4-Day Cape Town Ultimate Experience combines Table Mountain & City sights, Cape Peninsula & Boulders Beach penguins, Stellenbosch & Franschhoek Winelands, and a Big Five Safari Day Trip—and we can rearrange the order of days to match the clearest weather for Table Mountain.",
  },
  {
    question: "How far in advance should international tourists book South Africa tours?",
    answer:
      "During South Africa's peak summer season (November to March) and the Kruger winter safari season (May to September), we recommend booking 2 to 6 weeks in advance to guarantee your preferred vehicle and restaurant or safari reserve slots. Last-minute bookings can also be arranged directly via WhatsApp (+27 62 401 5042).",
  },
];

export default async function ToursPage() {
  const [tours, destinations] = await Promise.all([
    getTours(),
    getDestinations(),
  ]);

  const destinationOptions = destinations.map((d) => ({
    slug: d.slug,
    name: d.name,
  }));

  const items: PreRenderedTourItem[] = tours.map((tour) => ({
    id: tour.id,
    destinationSlug: tour.destinationSlug,
    category: tour.category,
    durationDays: tour.durationDays,
    priceFromZar: tour.priceFromZar,
    groupMin: tour.groupMin,
    groupMax: tour.groupMax,
    card: <TourCard tour={tour} />,
  }));

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Tours", href: "/tours" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={serviceJsonLd({
          name: "Private South Africa Tour Packages, Cape Town Sightseeing & Safaris",
          serviceType: "Private Guided Tours & Safari Packages",
          description:
            "Exclusively private day tours and multi-day holiday packages across Cape Town, Table Mountain, Cape Peninsula, Stellenbosch Winelands, Garden Route and Kruger National Park.",
          url: "/tours",
          areaServed: [
            "Cape Town",
            "Stellenbosch",
            "Franschhoek",
            "Garden Route",
            "Kruger National Park",
            "Johannesburg",
            "Victoria Falls",
          ],
        })}
      />
      <JsonLd data={faqJsonLd(TOURS_FAQS)} />
      <JsonLd
        data={itemListJsonLd(
          tours.map((t) => ({
            name: t.title,
            url: `/tours/${t.destinationSlug}/${t.slug}`,
          })),
          "South African tour packages",
        )}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs items={crumbs} />

        <div className="mt-8 max-w-3xl">
          <p className="text-caption font-medium tracking-[0.3em] text-accent">
            CAPE TOWN &amp; SOUTH AFRICA TOUR PACKAGES
          </p>
          <h1 className="text-lit mt-4 font-display text-display-sm uppercase text-foreground sm:text-display-md">
            Private South Africa Tours, Cape Town Sightseeing &amp; Safaris
          </h1>
          <p className="mt-5 text-body-md leading-relaxed text-muted-foreground">
            Explore South Africa with your own private vehicle and registered local
            driver-guide. From full-day Cape Town sightseeing tours covering Table Mountain,
            Cape Point, Boulders Beach Penguins and Stellenbosch wine estates, to
            Big Five wildlife safaris and multi-day Garden Route holiday packages—every
            itinerary includes door-to-door hotel pickup and flexible scheduling.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:gap-12">
              <div aria-hidden className="hidden lg:block lg:w-64 lg:shrink-0" />
              <div className="min-w-0 flex-1">
                <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {items.map((item) => (
                    <li key={item.id}>{item.card}</li>
                  ))}
                </ul>
              </div>
            </div>
          }
        >
          <ToursCatalogue items={items} destinations={destinationOptions} />
        </Suspense>

        {/* Destination & Service Cross-Links for Internal SEO */}
        <section className="mt-16 border-t border-border pt-14" aria-labelledby="tour-regions">
          <h2 id="tour-regions" className="font-display text-display-sm uppercase text-foreground">
            Browse Tours by South African Destination
          </h2>
          <p className="mt-3 max-w-2xl text-body-sm text-muted-foreground">
            Planning a multi-stop South Africa itinerary? Explore our regional destination guides and pair your tour with private airport transfers.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {destinations.map((dest) => (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="rounded-lg border border-border bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                {dest.name} Travel Guide &rarr;
              </Link>
            ))}
            <Link
              href="/transfers"
              className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-black"
            >
              Airport Transfers (CPT / JNB / DUR) &rarr;
            </Link>
            <Link
              href="/chauffeur"
              className="rounded-lg border border-border bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Private Chauffeur Hire &rarr;
            </Link>
          </div>
        </section>

        {/* Tours FAQ Section */}
        <section className="mt-16 border-t border-border pt-14" aria-labelledby="tours-faq">
          <div className="max-w-3xl">
            <h2 id="tours-faq" className="font-display text-display-sm uppercase text-foreground">
              Frequently Asked Questions — South Africa Private Tours
            </h2>
            <div className="mt-6">
              <FaqList faqs={TOURS_FAQS} />
            </div>
          </div>
        </section>

        {/* Direct Booking & Custom Itinerary CTA */}
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-10 sm:flex-row sm:flex-wrap">
          <Button asChild size="lg">
            <Link href="/enquire?service=tours">
              Request a Custom Tour Quote
              <ArrowRight aria-hidden className="ml-1.5 size-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366]/10 hover:text-[#25D366]"
          >
            <a
              href="https://wa.me/27624015042?text=Hi%20Lavish%20Travels%20%26%20Tours%2C%20I%20would%20like%20to%20enquire%20about%20a%20private%20tour%20in%20South%20Africa."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden className="mr-1.5 size-4 text-[#25D366]" />
              Chat on WhatsApp (+27 62 401 5042)
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="tel:+27624015042">
              <Phone aria-hidden className="mr-1.5 size-4 text-accent" />
              Call +27 62 401 5042
            </a>
          </Button>
        </div>
      </div>
    </>
  );
}
