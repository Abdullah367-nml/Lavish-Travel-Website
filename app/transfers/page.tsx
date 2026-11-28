import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Route as RouteIcon, PlaneLanding, MessageCircle } from "lucide-react";
import { getTransferRoutes, getReviews } from "@/lib/data";
import { formatMinutes } from "@/lib/format";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/shared/json-ld";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  itemListJsonLd,
  serviceJsonLd,
} from "@/lib/structured-data";
import { BrandImage } from "@/components/shared/brand-image";
import { InteractiveReviewSection } from "@/components/shared/review-form";
import { FaqList } from "@/components/shared/faq-list";

export const metadata: Metadata = {
  title:
    "Airport Transfers in Cape Town (CPT), Johannesburg (JNB) & Durban (DUR)",
  description:
    "Pre-book private, flight-tracked airport transfers from Cape Town International (CPT), OR Tambo (JNB) and King Shaka (DUR). Meet-and-greet arrivals, fixed rates, and executive vehicles.",
  alternates: { canonical: "/transfers" },
  keywords: [
    "Airport transfers in Cape Town",
    "Cape Town International Airport transfers",
    "OR Tambo airport transfers to Sandton",
    "King Shaka airport transfers to Umhlanga",
    "Private airport shuttle South Africa",
    "Cape Town airport to Stellenbosch transfer",
    "Cape Town airport to V&A Waterfront transfer",
  ],
};

const TRANSFERS_FAQS = [
  {
    question: "How do I find my chauffeur when I land at Cape Town (CPT), OR Tambo (JNB) or King Shaka (DUR)?",
    answer:
      "Your driver waits inside the terminal arrivals hall immediately after you exit customs and baggage reclaim, holding a clearly printed name board with your name. You also receive your chauffeur's name, vehicle registration, and direct WhatsApp mobile number before your flight departs.",
  },
  {
    question: "What happens if my international flight into South Africa is delayed?",
    answer:
      "We track every inbound flight number using live aviation radar. Whether your flight lands 30 minutes early or is delayed by four hours, we adjust your pickup time automatically with zero waiting-time surcharge.",
  },
  {
    question: "Are your South Africa airport transfer prices per person or per vehicle?",
    answer:
      "All airport transfer rates are fixed per private vehicle—never per passenger. The quoted price covers your executive sedan, luxury SUV, or Mercedes-Benz V-Class van, including airport parking, highway tolls, fuel, and luggage assistance.",
  },
  {
    question: "Can you provide child car seats for airport transfers in Cape Town and Johannesburg?",
    answer:
      "Yes. Complimentary baby capsules, toddler seats, and child booster seats are fitted prior to airport pickup upon request—simply note your child's age when booking.",
  },
];

/** Airport groupings, so the list reads the way people actually search. */
const GROUPS: { code: string | null; name: string; blurb: string }[] = [
  {
    code: "JNB",
    name: "OR Tambo International",
    blurb:
      "Johannesburg and Pretoria. Allow closer to an hour in either peak — the M1 northbound backs up hard between 06:30 and 08:30.",
  },
  {
    code: "CPT",
    name: "Cape Town International",
    blurb:
      "The City Bowl, Atlantic Seaboard and Winelands. Short and predictable outside the afternoon peak on the N2.",
  },
  {
    code: "DUR",
    name: "King Shaka International",
    blurb:
      "Umhlanga and Durban. King Shaka sits well north of the city, so Umhlanga is the shorter run.",
  },
  {
    code: null,
    name: "City to city",
    blurb:
      "Point-to-point corporate transfers. For more than two stops in a day, an hourly chauffeur booking usually costs less.",
  },
];

export default async function TransfersPage() {
  const [routes, reviews] = await Promise.all([
    getTransferRoutes(),
    getReviews(3),
  ]);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Transfers", href: "/transfers" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={serviceJsonLd({
          name: "Private Airport Transfers in Cape Town (CPT), Johannesburg (JNB) & Durban (DUR)",
          serviceType: "Airport Transfer Service",
          description:
            "24/7 flight-tracked private airport transfers with arrivals hall meet-and-greet at Cape Town International Airport, OR Tambo International Airport and King Shaka International Airport.",
          url: "/transfers",
          areaServed: [
            "Cape Town",
            "Stellenbosch",
            "Johannesburg",
            "Sandton",
            "Pretoria",
            "Durban",
            "Umhlanga",
          ],
        })}
      />
      <JsonLd data={faqJsonLd(TRANSFERS_FAQS)} />
      <JsonLd
        data={itemListJsonLd(
          routes.map((r) => ({
            name: `${r.origin} to ${r.destination}`,
            url: `/transfers/${r.slug}`,
          })),
          "Airport transfer routes",
        )}
      />

      {/* Hero banner — luxury transfer at night */}
      <div className="relative h-72 w-full overflow-hidden sm:h-88">
        <BrandImage
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1400&auto=format&fit=crop"
          alt="Private airport transfer vehicle in Cape Town and Johannesburg South Africa"
          fill
          width={1400}
          height={500}
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <p className="text-caption font-medium tracking-[0.3em] text-amber-400">
            24/7 SOUTH AFRICA AIRPORT TRANSFERS
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-display-sm uppercase text-white sm:text-display-md">
            Private Airport Transfers in Cape Town, Johannesburg &amp; Durban
          </h1>
          <p className="mt-3 max-w-2xl text-body-sm text-white/85">
            Live flight-tracked arrivals &middot; Personalized arrivals hall meet &amp; greet &middot; 100% fixed rates with zero waiting-time surcharges
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/enquire?service=transfers"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-black shadow-lg transition-transform hover:scale-105"
            >
              Request a Transfer Quote
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a
              href="https://wa.me/27624015042?text=Hi%20Lavish%20Travels%20%26%20Tours%2C%20I%20would%20like%20to%20book%20an%20airport%20transfer."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#25D366]/70 bg-black/60 px-6 py-3 text-sm font-semibold text-[#25D366] backdrop-blur-md transition-colors hover:bg-[#25D366]/15"
            >
              <MessageCircle aria-hidden className="size-4" />
              Book via WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs items={crumbs} />

        <div className="mt-8 max-w-3xl">
          <p className="text-caption font-medium tracking-[0.3em] text-accent">
            AIRPORT TRANSFERS
          </p>
          <h2 className="text-lit mt-4 font-display text-display-sm uppercase text-foreground sm:text-display-md">
            Select Your Route
          </h2>
          <p className="mt-5 text-body-md leading-relaxed text-muted-foreground">
            Choose your route below and enquire via WhatsApp for a personalised
            quote. We track your flight, so a delayed landing costs nothing
            extra, and there is no waiting-time surcharge or peak-hour
            multiplier.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-14">
          {GROUPS.map((group) => {
            const groupRoutes = routes.filter((r) => r.airportCode === group.code);
            if (groupRoutes.length === 0) return null;

            return (
              <section key={group.name} aria-labelledby={`group-${group.code ?? "city"}`}>
                <div className="flex items-start gap-3">
                  {group.code ? (
                    <PlaneLanding aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
                  ) : (
                    <RouteIcon aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
                  )}
                  <div>
                    <h2
                      id={`group-${group.code ?? "city"}`}
                      className="font-display text-heading-lg uppercase tracking-wide text-foreground"
                    >
                      {group.name}
                      {group.code && (
                        <span className="ml-3 text-caption tracking-[0.2em] text-muted-foreground">
                          {group.code}
                        </span>
                      )}
                    </h2>
                    <p className="mt-2 max-w-2xl text-body-sm leading-relaxed text-muted-foreground">
                      {group.blurb}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 flex flex-col gap-3">
                  {groupRoutes.map((route) => (
                    <li key={route.id}>
                      <Card interactive>
                        <Link
                          href={`/transfers/${route.slug}`}
                          className="group flex flex-col gap-4 p-5 outline-none sm:flex-row sm:items-center sm:justify-between sm:p-6"
                        >
                          <div className="min-w-0">
                            <p className="font-display text-heading-sm uppercase tracking-wide text-foreground transition-colors group-hover:text-accent">
                              {route.destination}
                            </p>
                            <dl className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
                              <div className="flex items-center gap-1.5">
                                <Clock aria-hidden className="size-3.5 text-accent" />
                                <dt className="sr-only">Duration</dt>
                                <dd className="text-caption uppercase tracking-[0.14em] text-muted-foreground">
                                  {formatMinutes(route.durationMinutes)}
                                </dd>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <RouteIcon aria-hidden className="size-3.5 text-accent" />
                                <dt className="sr-only">Distance</dt>
                                <dd className="text-caption uppercase tracking-[0.14em] text-muted-foreground">
                                  {route.distanceKm} km
                                </dd>
                              </div>
                            </dl>
                          </div>

                          <div className="flex items-center gap-2 text-accent">
                            <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                              View Route
                            </span>
                            <ArrowRight
                              aria-hidden
                              className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                            />
                          </div>
                        </Link>
                      </Card>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <section className="mt-16 border-t border-border pt-14" aria-labelledby="transfer-faqs">
          <div className="max-w-3xl">
            <h2 id="transfer-faqs" className="font-display text-display-sm uppercase text-foreground">
              Frequently Asked Questions — South Africa Airport Transfers
            </h2>
            <div className="mt-6">
              <FaqList faqs={TRANSFERS_FAQS} />
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-14" aria-labelledby="transfer-cities">
          <h2 id="transfer-cities" className="font-display text-display-sm uppercase text-foreground">
            Need a Full-Day Chauffeur or Private Tour After Arrival?
          </h2>
          <p className="mt-3 max-w-2xl text-body-sm text-muted-foreground">
            Combine your airport transfer with an hourly executive chauffeur or private sightseeing tour in your arrival city.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/chauffeur/cape-town"
              className="rounded-lg border border-border bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Cape Town Chauffeur &rarr;
            </Link>
            <Link
              href="/chauffeur/stellenbosch"
              className="rounded-lg border border-border bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Stellenbosch Winelands Chauffeur &rarr;
            </Link>
            <Link
              href="/chauffeur/johannesburg"
              className="rounded-lg border border-border bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Johannesburg &amp; Sandton Chauffeur &rarr;
            </Link>
            <Link
              href="/chauffeur/pretoria"
              className="rounded-lg border border-border bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Pretoria Diplomatic Chauffeur &rarr;
            </Link>
            <Link
              href="/chauffeur/durban"
              className="rounded-lg border border-border bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Durban &amp; Umhlanga Chauffeur &rarr;
            </Link>
            <Link
              href="/tours"
              className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-black"
            >
              Explore Private Tours &amp; Safaris &rarr;
            </Link>
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-14" aria-labelledby="transfer-reviews">
          <h2 id="transfer-reviews" className="mb-6 font-display text-display-sm uppercase text-foreground">
            Airport Transfer Ratings &amp; Reviews
          </h2>
          <InteractiveReviewSection
            initialReviews={reviews}
            defaultServiceOrTour="Airport Transfers (CPT / JNB / DUR)"
            heading="Rate Our Airport Transfer Service"
            subheading="Share your rating for our airport pickup, flight tracking, and driver professionalism."
          />
        </section>
      </div>
    </>
  );
}
