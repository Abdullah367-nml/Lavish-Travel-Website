import Link from "next/link";
import { MapPin, ArrowUpRight, Globe2, Plane, Compass, HelpCircle } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { FaqList } from "@/components/shared/faq-list";

export const HOME_FAQS = [
  {
    question: "What services does Lavish Travels & Tours offer in South Africa?",
    answer:
      "We are a full-service South African luxury travel agency and ground transport operator based in Cape Town with hubs in Johannesburg, Pretoria, Stellenbosch and Durban. We provide private guided sightseeing tours (Table Mountain, Cape Peninsula, Boulders Beach Penguins, Stellenbosch & Franschhoek Winelands, Garden Route), Big Five safari packages (Aquila Game Reserve & Kruger National Park), 24/7 flight-tracked airport transfers (CPT, JNB & DUR), executive chauffeur hire, and self-drive luxury car rental.",
  },
  {
    question: "How do international tourists book tours or airport transfers before arriving in South Africa?",
    answer:
      "You can request an instant written quote online via our Trip Planner form or chat directly with our 24/7 South African concierge team on WhatsApp (+27 62 401 5042). We confirm your itinerary, fixed pricing in ZAR, and driver details in advance—with no hidden fees and flexible payment options including Visa, Mastercard, EFT, or cash on arrival.",
  },
  {
    question: "Which cities and airports in South Africa do you serve?",
    answer:
      "We operate across Cape Town (Cape Town International Airport CPT, V&A Waterfront, Camps Bay, City Bowl), the Cape Winelands (Stellenbosch, Franschhoek & Paarl), the Garden Route, Johannesburg (OR Tambo International Airport JNB & Sandton), Pretoria, Durban (King Shaka International Airport DUR & Umhlanga), and Kruger National Park.",
  },
  {
    question: "Is it better to book a private driver-guide or rent a self-drive car in South Africa?",
    answer:
      "For Cape Town sightseeing, the Stellenbosch Winelands (where South Africa strictly enforces a 0.05% blood-alcohol limit), and Johannesburg business travel, a private chauffeur-guide is the safest, most relaxing choice—allowing you to enjoy mountain passes like Chapman's Peak without parking stress. For week-long coastal road trips along the Garden Route, we offer both chauffeur-driven packages and fully insured self-drive luxury SUVs.",
  },
  {
    question: "Are your Cape Town and South Africa tours private or shared with strangers?",
    answer:
      "All of our Cape Town day tours, Winelands excursions, airport transfers, and custom multi-day itineraries are 100% private for you and your travel companions. You travel in an air-conditioned executive vehicle with your own dedicated local driver-guide and flexible departure times.",
  },
];

const SERVICE_HUBS = [
  {
    city: "Cape Town & Peninsula",
    region: "Western Cape • CPT Airport",
    description:
      "Private Table Mountain tours, Cape Point & Boulders Beach penguins, V&A Waterfront chauffeur service, and CPT airport transfers.",
    links: [
      { label: "Cape Town Tours", href: "/tours/cape-town" },
      { label: "CPT Airport Transfer", href: "/transfers/cape-town-airport-to-city-centre" },
      { label: "Cape Town Chauffeur", href: "/chauffeur/cape-town" },
    ],
  },
  {
    city: "Stellenbosch & Winelands",
    region: "Western Cape • Wine Country",
    description:
      "Private wine estate tours across Stellenbosch, Franschhoek and Paarl with a dedicated chauffeur so nobody has to count tastings.",
    links: [
      { label: "Winelands Guide", href: "/destinations/cape-winelands" },
      { label: "CPT to Stellenbosch", href: "/transfers/cape-town-airport-to-stellenbosch" },
      { label: "Stellenbosch Chauffeur", href: "/chauffeur/stellenbosch" },
    ],
  },
  {
    city: "Garden Route & Hermanus",
    region: "Western Cape to Eastern Cape",
    description:
      "Multi-day coastal journeys through Hermanus whale watching, Mossel Bay, Knysna, Wilderness, Tsitsikamma and malaria-free safaris.",
    links: [
      { label: "Garden Route Packages", href: "/tours/garden-route" },
      { label: "Destination Guide", href: "/destinations/garden-route" },
      { label: "7-Day Itinerary Guide", href: "/blog/how-long-garden-route" },
    ],
  },
  {
    city: "Johannesburg & Pretoria",
    region: "Gauteng • OR Tambo (JNB)",
    description:
      "Executive chauffeur service in Sandton, Rosebank and Pretoria, flight-tracked OR Tambo airport transfers, and Soweto heritage tours.",
    links: [
      { label: "JNB to Sandton Transfer", href: "/transfers/or-tambo-to-sandton" },
      { label: "Johannesburg Chauffeur", href: "/chauffeur/johannesburg" },
      { label: "Pretoria Chauffeur", href: "/chauffeur/pretoria" },
    ],
  },
  {
    city: "Kruger & Panorama Route",
    region: "Mpumalanga & Limpopo",
    description:
      "Big Five wildlife safaris in Kruger National Park and private open-vehicle game drives paired with Blyde River Canyon.",
    links: [
      { label: "Kruger Safari Guide", href: "/destinations/kruger-national-park" },
      { label: "Panorama Route", href: "/destinations/panorama-route" },
      { label: "Best Safari Season", href: "/blog/when-to-visit-kruger" },
    ],
  },
  {
    city: "Durban & Drakensberg",
    region: "KwaZulu-Natal • King Shaka (DUR)",
    description:
      "King Shaka airport transfers to Umhlanga Rocks and Durban ICC, coastal chauffeur hire, and uKhahlamba-Drakensberg excursions.",
    links: [
      { label: "DUR to Umhlanga Transfer", href: "/transfers/king-shaka-to-umhlanga" },
      { label: "Durban Chauffeur", href: "/chauffeur/durban" },
      { label: "Drakensberg Guide", href: "/destinations/drakensberg" },
    ],
  },
];

export function SouthAfricaPlanningGuide() {
  return (
    <section className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Part 1: Where We Operate in South Africa (Local SEO Hub Matrix) */}
        <SectionHeading
          eyebrow="NATIONWIDE COVERAGE"
          title="Where We Operate Across South Africa"
          lead="From the Atlantic Seaboard of Cape Town and the vineyards of Stellenbosch to executive transfers in Johannesburg, Pretoria, Durban and Big Five safari reserves."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_HUBS.map((hub) => (
            <div
              key={hub.city}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
            >
              <div>
                <p className="flex items-center gap-1.5 text-caption font-semibold uppercase tracking-[0.18em] text-accent">
                  <MapPin aria-hidden className="size-3.5" />
                  {hub.region}
                </p>
                <h3 className="mt-2 font-display text-heading-md uppercase tracking-wide text-foreground">
                  {hub.city}
                </h3>
                <p className="mt-2.5 text-body-sm leading-relaxed text-muted-foreground">
                  {hub.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-border/80 pt-4">
                {hub.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1 rounded-md border border-border bg-background/70 px-2.5 py-1 text-xs font-medium text-foreground/85 transition-colors hover:border-accent hover:text-accent"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden className="size-3 text-accent" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Part 2: International Tourist Trip Planning Resources */}
        <div className="mt-16 rounded-2xl border border-border bg-surface/60 p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-3">
            <div>
              <p className="flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.22em] text-accent">
                <Globe2 aria-hidden className="size-4" />
                VISITING SOUTH AFRICA
              </p>
              <h2 className="mt-3 font-display text-display-sm uppercase text-foreground">
                Planning Your Trip to South Africa
              </h2>
              <p className="mt-3 text-body-sm leading-relaxed text-muted-foreground">
                Whether you are visiting from the UK, USA, Europe, the Middle East,
                Australia, or travelling domestically within South Africa, our specialist
                guides help you plan timing, airport logistics, and sightseeing routes.
              </p>
              <Link
                href="/blog"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent hover:underline"
              >
                Read All South Africa Travel Guides &rarr;
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
              <Link
                href="/blog/how-to-plan-a-trip-to-south-africa"
                className="group flex flex-col justify-between rounded-xl border border-border bg-background p-5 transition-colors hover:border-accent/60"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-caption uppercase tracking-widest text-accent">
                    <Compass aria-hidden className="size-3.5" />
                    First-Timer&apos;s Guide
                  </span>
                  <h3 className="mt-2 font-display text-heading-sm uppercase text-foreground group-hover:text-accent">
                    How to Plan a Trip to South Africa
                  </h3>
                  <p className="mt-2 text-body-xs leading-relaxed text-muted-foreground">
                    Best seasons for Cape Town vs Kruger, how many days to allow, safety tips, and ideal itineraries.
                  </p>
                </div>
                <span className="mt-4 text-xs font-semibold text-accent">
                  Read Planning Guide &rarr;
                </span>
              </Link>

              <Link
                href="/blog/best-tourist-destinations-in-cape-town"
                className="group flex flex-col justify-between rounded-xl border border-border bg-background p-5 transition-colors hover:border-accent/60"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-caption uppercase tracking-widest text-accent">
                    <MapPin aria-hidden className="size-3.5" />
                    Cape Town Highlights
                  </span>
                  <h3 className="mt-2 font-display text-heading-sm uppercase text-foreground group-hover:text-accent">
                    Best Tourist Destinations in Cape Town
                  </h3>
                  <p className="mt-2 text-body-xs leading-relaxed text-muted-foreground">
                    Table Mountain, Cape Point, Boulders Beach Penguins, Chapman&apos;s Peak, Stellenbosch &amp; Big Five safaris.
                  </p>
                </div>
                <span className="mt-4 text-xs font-semibold text-accent">
                  Explore Top 10 Sights &rarr;
                </span>
              </Link>

              <Link
                href="/blog/airport-transfers-south-africa-guide"
                className="group flex flex-col justify-between rounded-xl border border-border bg-background p-5 transition-colors hover:border-accent/60"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-caption uppercase tracking-widest text-accent">
                    <Plane aria-hidden className="size-3.5" />
                    Arrival Logistics
                  </span>
                  <h3 className="mt-2 font-display text-heading-sm uppercase text-foreground group-hover:text-accent">
                    How to Arrange Airport Transfers in South Africa
                  </h3>
                  <p className="mt-2 text-body-xs leading-relaxed text-muted-foreground">
                    Everything international arrivals need to know about meet-and-greet pickups at CPT, OR Tambo (JNB) and King Shaka (DUR).
                  </p>
                </div>
                <span className="mt-4 text-xs font-semibold text-accent">
                  Read Transfer Guide &rarr;
                </span>
              </Link>

              <Link
                href="/blog/best-ways-to-explore-south-africa"
                className="group flex flex-col justify-between rounded-xl border border-border bg-background p-5 transition-colors hover:border-accent/60"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-caption uppercase tracking-widest text-accent">
                    <HelpCircle aria-hidden className="size-3.5" />
                    Transport Comparison
                  </span>
                  <h3 className="mt-2 font-display text-heading-sm uppercase text-foreground group-hover:text-accent">
                    Private Chauffeur-Guide vs Self-Drive in South Africa
                  </h3>
                  <p className="mt-2 text-body-xs leading-relaxed text-muted-foreground">
                    When to hire a private driver-guide for wine tours and city days versus renting a self-drive 4x4 or SUV.
                  </p>
                </div>
                <span className="mt-4 text-xs font-semibold text-accent">
                  Compare Options &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Part 3: Homepage Frequently Asked Questions */}
        <div className="mt-16 border-t border-border pt-14">
          <div className="max-w-3xl">
            <p className="text-caption font-medium uppercase tracking-[0.28em] text-accent">
              COMMON QUESTIONS
            </p>
            <h2 className="mt-2 font-display text-display-sm uppercase text-foreground">
              Frequently Asked Questions About Travelling in South Africa
            </h2>
            <p className="mt-3 text-body-sm text-muted-foreground">
              Answers to the questions international visitors and local clients ask most often when booking tours, safaris, and airport transfers.
            </p>
            <div className="mt-8">
              <FaqList faqs={HOME_FAQS} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
