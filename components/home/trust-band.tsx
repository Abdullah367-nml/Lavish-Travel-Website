import { ShieldCheck, Clock, Users, PlaneLanding, Banknote } from "lucide-react";

/**
 * The "Why Lavish" trust band.
 *
 * Highlights verifiable operational commitments for international tourists
 * and local corporate clients across South Africa.
 */
const PILLARS = [
  {
    icon: Users,
    title: "Exclusively Private Tours",
    body: "Your vehicle and driver-guide are reserved solely for your party — flexible departure times and unhurried sightseeing in Cape Town and beyond.",
  },
  {
    icon: ShieldCheck,
    title: "PDP-Certified & Insured",
    body: "Comprehensive passenger liability cover on every vehicle, and every chauffeur holds a valid South African Professional Driving Permit.",
  },
  {
    icon: PlaneLanding,
    title: "Live Flight Tracking",
    body: "We monitor arrivals at Cape Town (CPT), OR Tambo (JNB) and King Shaka (DUR). If your flight is delayed, your chauffeur adjusts automatically at no extra fee.",
  },
  {
    icon: Clock,
    title: "24/7 Operations Control",
    body: "A staffed South African concierge line and WhatsApp dispatch — not an automated answering service. Real support before and during your trip.",
  },
  {
    icon: Banknote,
    title: "Fixed Transparent Pricing",
    body: "All-inclusive written quotes covering fuel, highway tolls and airport parking. No peak-hour surge multipliers or hidden waiting-time charges.",
  },
];

export function TrustBand() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <p className="text-caption font-medium uppercase tracking-[0.28em] text-accent">
          TRUSTED SOUTH AFRICAN TRAVEL PARTNER
        </p>
        <h2 className="mt-2 font-display text-display-sm uppercase text-foreground">
          Why International Tourists Choose Lavish Travels &amp; Tours
        </h2>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PILLARS.map((pillar) => (
            <li key={pillar.title} className="flex flex-col gap-3">
              <pillar.icon aria-hidden className="size-5 text-accent" />
              <h3 className="font-display text-heading-sm uppercase tracking-wide text-foreground">
                {pillar.title}
              </h3>
              <p className="text-body-sm leading-relaxed text-muted-foreground">
                {pillar.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
