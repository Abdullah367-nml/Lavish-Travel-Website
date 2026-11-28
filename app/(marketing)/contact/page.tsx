import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Button } from "@/components/ui/button";
import { getDirectEmailUrl } from "@/lib/whatsapp";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, organizationJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title:
    "Contact Lavish Travels & Tours — 24/7 South Africa Travel Concierge & Airport Dispatch",
  description:
    "Contact Lavish Travels & Tours (Pvt) Ltd in Cape Town, Johannesburg, Stellenbosch, Pretoria and Durban. 24/7 WhatsApp (+27 62 401 5042), phone and email support for tours and airport transfers.",
  alternates: { canonical: "/contact" },
};

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function ContactPage() {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <div className="bg-background text-foreground">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={organizationJsonLd()} />
      {/* Scenic Header */}
      <section className="relative isolate flex min-h-[380px] items-end overflow-hidden border-b border-border sm:min-h-[460px]">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=2000&auto=format&fit=crop&q=90"
          alt="Luxury resort and coastal sunset in South Africa"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/45 to-black/15"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-black/30 to-black/20"
        />

        <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <p className="mt-6 text-caption font-medium tracking-[0.3em] text-accent">
            24/7 CLIENT SUPPORT
          </p>
          <h1 className="text-lit mt-3 font-display text-display-sm uppercase tracking-tight text-foreground sm:text-display-md">
            We Are Here For You
          </h1>
          <p className="mt-4 max-w-xl text-body-md leading-relaxed text-foreground/80 sm:text-body-lg">
            Have a question, need an urgent airport transfer, or planning a multi-day
            safari? Our operations team is available around the clock.
          </p>
        </div>
      </section>

      {/* Contact Cards & Form Bridge */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Card 1: WhatsApp */}
          <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-8 transition-all hover:border-accent/60 hover:shadow-[0_0_30px_rgba(255,149,0,0.2)]">
            <div>
              <div className="flex size-12 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                <MessageCircle className="size-6" />
              </div>
              <h2 className="mt-6 font-display text-heading-md uppercase text-foreground">
                WhatsApp Dispatch
              </h2>
              <p className="mt-2 text-body-sm leading-relaxed text-muted-foreground">
                Instant messaging for fast quotes, driver tracking, and quick itinerary questions.
              </p>
            </div>
            <div className="mt-8">
              <Button asChild className="w-full">
                <a
                  href="https://wa.me/27624015042?text=Hi%20Lavish%20Travels,%20I%20would%20like%20to%20enquire%20about%20a%20trip"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 size-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Card 2: 24/7 Operations Line */}
          <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-8 transition-all hover:border-accent/60 hover:shadow-[0_0_30px_rgba(255,149,0,0.2)]">
            <div>
              <div className="flex size-12 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                <Phone className="size-6" />
              </div>
              <h2 className="mt-6 font-display text-heading-md uppercase text-foreground">
                24/7 Phone Support
              </h2>
              <p className="mt-2 text-body-sm leading-relaxed text-muted-foreground">
                A staffed operations line, not an automated machine. Call anytime day or night.
              </p>
            </div>
            <div className="mt-8">
              <Button asChild variant="outline" className="w-full border-accent/40 hover:bg-accent/10">
                <a href="tel:+27624015042">
                  <Phone className="mr-2 size-4 text-accent" />
                  +27 62 401 5042
                </a>
              </Button>
            </div>
          </div>

          {/* Card 3: Email Concierge */}
          <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-8 transition-all hover:border-accent/60 hover:shadow-[0_0_30px_rgba(255,149,0,0.2)]">
            <div>
              <div className="flex size-12 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                <Mail className="size-6" />
              </div>
              <h2 className="mt-6 font-display text-heading-md uppercase text-foreground">
                Email Concierge
              </h2>
              <p className="mt-2 text-body-sm leading-relaxed text-muted-foreground">
                Detailed proposals, corporate contracts, and bespoke private itineraries.
              </p>
            </div>
            <div className="mt-8">
              <Button asChild variant="outline" className="w-full border-accent/40 hover:bg-accent/10">
                <a
                  href={getDirectEmailUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Mail className="mr-2 size-4 text-accent" />
                  ilavishtravels@gmail.com
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Social Connect Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:px-8">
          <div className="flex items-center gap-3.5">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[#1877F2]/10 text-[#1877F2]">
              <FacebookIcon className="size-5 fill-current" />
            </div>
            <div>
              <h3 className="font-display text-heading-sm uppercase text-foreground">
                Follow Us on Facebook
              </h3>
              <p className="mt-0.5 text-body-xs text-muted-foreground">
                Join our Facebook community for South African travel inspiration, guest stories, and special safari offers.
              </p>
            </div>
          </div>
          <Button asChild variant="outline" className="shrink-0 border-[#1877F2]/40 hover:bg-[#1877F2]/10 hover:text-[#1877F2]">
            <a
              href="https://www.facebook.com/profile.php?id=61596704120699"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Facebook Page
              <ArrowRight className="ml-2 size-4" />
            </a>
          </Button>
        </div>

        {/* Hub Locations & Custom Trip Quote banner */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface to-surface-elevated p-8 sm:p-12 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-caption font-medium tracking-[0.3em] text-accent">
                OPERATING HUBS
              </p>
              <h2 className="mt-3 font-display text-display-sm uppercase tracking-tight text-foreground">
                Across South Africa
              </h2>
              <p className="mt-4 text-body-md leading-relaxed text-muted-foreground">
                We maintain active driver teams and luxury fleet depots in Cape Town,
                Johannesburg (O.R. Tambo &amp; Sandton), Durban, and Kruger Mpumalanga.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium text-foreground">Cape Town Operations Depot</p>
                    <p className="text-sm text-muted-foreground">V&amp;A Waterfront &amp; Cape Town International (CPT)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium text-foreground">Johannesburg &amp; Kruger Depot</p>
                    <p className="text-sm text-muted-foreground">Sandton City &amp; O.R. Tambo International (JNB)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-background p-8 text-center sm:p-10">
              <h3 className="font-display text-heading-lg uppercase text-foreground">
                Need a Custom Quote?
              </h3>
              <p className="mt-3 text-body-sm text-muted-foreground">
                Use our guided trip planner to request dates, vehicles, and destinations in under two minutes.
              </p>
              <Button asChild size="lg" className="mt-6 w-full">
                <Link href="/enquire">
                  Start Online Request
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
