import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { getCities, getVehicles, getReviews } from "@/lib/data";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { VehicleCard } from "@/components/shared/vehicle-card";
import { Card, CardBody } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/structured-data";
import { FaqList } from "@/components/shared/faq-list";
import { InteractiveReviewSection } from "@/components/shared/review-form";

export const metadata: Metadata = {
  title:
    "Private Chauffeur Service South Africa — Cape Town, Johannesburg, Stellenbosch & Durban",
  description:
    "Hire a private chauffeur and executive Mercedes-Benz sedan, V-Class van or luxury SUV in Cape Town, Stellenbosch, Johannesburg, Sandton, Pretoria and Durban. Hourly, daily and multi-day rates.",
  alternates: { canonical: "/chauffeur" },
  keywords: [
    "Private chauffeur service South Africa",
    "Chauffeur hire Cape Town",
    "Executive chauffeur Johannesburg Sandton",
    "Private driver Stellenbosch wine tours",
    "Luxury chauffeur Durban",
    "Tourist transportation in Cape Town",
  ],
};

const FAQS = [
  {
    question: "Is it cheaper to book hourly or as separate transfers?",
    answer:
      "If your day involves more than two stops, an hourly booking with the driver waiting is almost always cheaper than separate point-to-point transfers — and considerably less stressful, because your luggage stays in the car.",
  },
  {
    question: "What qualifications do your drivers hold?",
    answer:
      "Every driver holds a valid Professional Driving Permit, is background checked, and carries passenger liability cover. Drivers working on diplomatic or corporate accounts are briefed on discretion.",
  },
  {
    question: "Can the driver act as a guide?",
    answer:
      "In Cape Town and Johannesburg, yes — many of our drivers are registered guides, and on tour work that is who we assign. Say so when you book; a driver-guide and a driver are not the same booking.",
  },
  {
    question: "What is the minimum booking?",
    answer:
      "Four hours for hourly chauffeur work in the major cities. Airport transfers have no minimum and are charged at the fixed route price instead.",
  },
];

export default async function ChauffeurPage() {
  const [cities, vehicles, reviews] = await Promise.all([
    getCities(),
    getVehicles(),
    getReviews(3),
  ]);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Chauffeur Hire", href: "/chauffeur" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={serviceJsonLd({
          name: "Private Chauffeur Service & Executive Driver Hire in South Africa",
          serviceType: "Chauffeur Service",
          description:
            "Hourly, daily and multi-day executive chauffeur service with PDP-certified drivers across Cape Town, Stellenbosch, Johannesburg, Sandton, Pretoria and Durban.",
          url: "/chauffeur",
          areaServed: [
            "Cape Town",
            "Stellenbosch",
            "Johannesburg",
            "Sandton",
            "Pretoria",
            "Durban",
          ],
        })}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs items={crumbs} />

        <div className="mt-8 max-w-3xl">
          <p className="text-caption font-medium tracking-[0.3em] text-accent">
            EXECUTIVE CHAUFFEUR SERVICE
          </p>
          <h1 className="text-lit mt-4 font-display text-display-sm uppercase text-foreground sm:text-display-md">
            Private Chauffeur Service in South Africa
          </h1>
          <p className="mt-5 text-body-md leading-relaxed text-muted-foreground">
            Executive Mercedes-Benz sedans, BMW 5 Series, luxury V-Class vans and
            minibuses with vetted, PDP-certified drivers — by the hour, the day or
            the week. Ideal for Cape Town sightseeing, Stellenbosch wine estate days,
            Johannesburg &amp; Sandton corporate roadshows, diplomatic hosting,
            weddings and VIP events across South Africa.
          </p>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Vetted drivers with Professional Driving Permits",
            "Vehicles tracked, serviced and fully insured",
            "Waiting time included in hourly bookings",
            "One point of contact for multi-vehicle days",
          ].map((item) => (
            <li key={item} className="flex gap-2.5">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
              <span className="text-body-sm leading-relaxed text-muted-foreground">
                {item}
              </span>
            </li>
          ))}
        </ul>

        {/* City pages — each with its own copy, not a template. */}
        <section className="mt-16" aria-labelledby="cities">
          <h2
            id="cities"
            className="font-display text-display-sm uppercase text-foreground"
          >
            Where We Operate Across South Africa
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => (
              <li key={city.slug}>
                <Card interactive className="h-full">
                  <Link
                    href={`/chauffeur/${city.slug}`}
                    className="group block h-full outline-none"
                  >
                    <CardBody className="flex h-full flex-col">
                      <h3 className="flex items-start justify-between gap-3 font-display text-heading-md uppercase tracking-wide text-foreground transition-colors group-hover:text-accent">
                        {city.name}
                        <ArrowUpRight
                          aria-hidden
                          className="mt-1 size-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </h3>
                      <p className="mt-1 text-caption uppercase tracking-[0.14em] text-muted-foreground">
                        {city.province}
                      </p>
                      <p className="mt-4 flex-1 text-body-sm leading-relaxed text-muted-foreground">
                        {city.chauffeurIntro.split(". ")[0]}.
                      </p>
                    </CardBody>
                  </Link>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="chauffeur-fleet">
          <h2
            id="chauffeur-fleet"
            className="font-display text-display-sm uppercase text-foreground"
          >
            Chauffeur fleet
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.slice(0, 3).map((vehicle) => (
              <li key={vehicle.id}>
                <VehicleCard vehicle={vehicle} />
              </li>
            ))}
          </ul>
          <Button asChild variant="link" className="mt-6 px-0">
            <Link href="/fleet">See the full fleet</Link>
          </Button>
        </section>

        <section className="mt-16" aria-labelledby="chauffeur-faq">
          <h2
            id="chauffeur-faq"
            className="font-display text-display-sm uppercase text-foreground"
          >
            Questions
          </h2>
          <div className="mt-6 max-w-3xl">
            <FaqList faqs={FAQS} />
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-14" aria-labelledby="chauffeur-reviews">
          <h2 id="chauffeur-reviews" className="mb-6 font-display text-display-sm uppercase text-foreground">
            Chauffeur Service Ratings &amp; Reviews
          </h2>
          <InteractiveReviewSection
            initialReviews={reviews}
            defaultServiceOrTour="Private Chauffeur Service"
            heading="Rate Our Chauffeur Service"
            subheading="Share your experience with our executive chauffeurs and vehicles."
          />
        </section>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-10 sm:flex-row sm:flex-wrap">
          <Button asChild size="lg">
            <Link href="/enquire?service=chauffeur">Get a Chauffeur Quote</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366]/10 hover:text-[#25D366]"
          >
            <a
              href="https://wa.me/27624015042?text=Hi%20Lavish%20Travels%20%26%20Tours%2C%20I%20would%20like%20to%20enquire%20about%20private%20chauffeur%20hire."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden className="mr-1.5 size-4 text-[#25D366]" />
              WhatsApp Chauffeur Desk
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="tel:+27624015042">Call +27 62 401 5042</a>
          </Button>
        </div>
      </div>
    </>
  );
}
