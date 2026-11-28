import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Clock, Users, Compass, Star, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * World-class cinematic homepage hero featuring real African travel scenery,
 * layered with luxury dark vignette, metallic gold glows, semantic H1 for
 * non-branded search discovery, and floating trust markers.
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-background sm:min-h-[580px] lg:min-h-[640px]">
      {/* Real High-Resolution Luxury Resort & Grand Hotel Scenery */}
      <Image
        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=2000&auto=format&fit=crop&q=90"
        alt="Luxury travel agency in Cape Town and South Africa — private tours, safaris and chauffeur transfers"
        fill
        priority
        sizes="100vw"
        className="-z-30 scale-105 object-cover object-center transition-transform duration-1000 ease-out"
      />

      {/* Balanced luxury overlay gradient so the hero image stays bright and eye-catching */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-gradient-to-r from-black/85 via-black/55 to-black/15"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-gradient-to-t from-background via-black/25 to-black/25"
      />

      {/* Warm Golden Safari Sunset Radial Glow */}
      <div
        aria-hidden
        className="animate-pulse-glow absolute -z-10 h-[400px] w-[400px] rounded-full opacity-60 blur-[100px] sm:h-[550px] sm:w-[550px]"
        style={{
          right: "8%",
          top: "15%",
          background:
            "radial-gradient(circle, rgb(255 149 0 / 0.35) 0%, rgb(217 75 35 / 0.15) 50%, transparent 70%)",
        }}
      />

      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-20 sm:px-6 sm:pb-12 sm:pt-24 lg:px-8 lg:pb-14">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-black/60 px-3.5 py-1 backdrop-blur-md">
          <Compass className="size-3 text-accent animate-spin-slow" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            South Africa Travel Agency &middot; Cape Town &amp; Nationwide
          </span>
        </div>

        {/* Semantic SEO H1 Headline */}
        <h1 className="text-lit mt-4 max-w-4xl font-display text-[2.1rem] leading-[1.02] uppercase tracking-tight text-foreground sm:text-[2.85rem] lg:text-[3.5rem]">
          Private Tours, Safaris &amp;
          <span className="mt-1 block bg-gradient-to-r from-accent via-amber-200 to-amber-500 bg-clip-text text-transparent">
            Chauffeur Transfers in South Africa
          </span>
        </h1>

        {/* Lead text addressing What, Where, Who & Why */}
        <p className="mt-4 max-w-2xl text-body-sm leading-relaxed text-foreground/90 sm:text-body-md">
          Lavish Travels &amp; Tours crafts bespoke private sightseeing tours in Cape Town,
          Stellenbosch wine estates, the Garden Route and Kruger National Park, alongside
          flight-tracked airport transfers (CPT, JNB &amp; DUR), executive chauffeur hire
          and luxury self-drive rental for international tourists, families and corporate travellers.
        </p>

        {/* CTA Buttons */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button asChild size="lg" className="shadow-[0_0_25px_rgba(255,149,0,0.35)]">
            <Link href="/tours">
              Explore South Africa Tours
              <ArrowRight aria-hidden className="ml-1.5 size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-accent/40 hover:bg-accent/10">
            <Link href="/transfers">Book Airport Transfer</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[#25D366]/60 bg-black/55 text-[#25D366] backdrop-blur-md hover:bg-[#25D366]/15 hover:text-[#25D366]"
          >
            <a
              href="https://wa.me/27624015042?text=Hi%20Lavish%20Travels%20%26%20Tours%2C%20I%20am%20planning%20a%20trip%20to%20South%20Africa%20and%20would%20like%20to%20enquire."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden className="mr-1.5 size-4 text-[#25D366]" />
              WhatsApp +27 62 401 5042
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-amber-400/60 bg-black/55 text-amber-300 backdrop-blur-md hover:bg-amber-400/15 hover:text-amber-200"
          >
            <a href="#reviews">
              <Star aria-hidden className="mr-1.5 size-4 fill-amber-400 text-amber-400" />
              Rate Our Service
            </a>
          </Button>
        </div>

        {/* Floating Trust Indicators */}
        <div className="mt-8 grid max-w-3xl grid-cols-2 gap-3.5 border-t border-white/10 pt-5 sm:grid-cols-3 sm:mt-10 sm:pt-6">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg border border-accent/30 bg-black/50 text-accent">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">100% Fixed Rates</p>
              <p className="text-[11px] text-muted-foreground">No hidden surge or waiting fees</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg border border-accent/30 bg-black/50 text-accent">
              <Clock className="size-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">24/7 Airport Meet &amp; Greet</p>
              <p className="text-[11px] text-muted-foreground">CPT, OR Tambo &amp; King Shaka</p>
            </div>
          </div>

          <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
            <div className="flex size-10 items-center justify-center rounded-lg border border-accent/30 bg-black/50 text-accent">
              <Users className="size-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Exclusively Private Guides</p>
              <p className="text-[11px] text-muted-foreground">PDP-certified local specialists</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
