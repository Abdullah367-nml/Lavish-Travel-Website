/**
 * Single source of truth for name, address and phone (NAP), plus the legal
 * disclosure fields.
 *
 * Section 6 requires the NAP shown in the footer, the NAP in the
 * TravelAgency structured data, and the NAP on the Google Business Profile
 * to be byte-identical — inconsistent NAP is one of the most common local
 * SEO problems. Keeping one object and rendering it everywhere makes that
 * automatic.
 *
 * Values marked TODO are placeholders that must be replaced with the real
 * registration details before launch. ECTA section 43 requires full
 * supplier disclosure, and TGCSA/SATSA claims must not be published until
 * the certificates are actually held.
 */
export const site = {
  name: "Lavish Travels & Tours",
  alternateNames: [
    "Lavish Travel & Tour",
    "Lavish Travels & Tours (Pvt) Ltd",
    "Lavish Travels SA",
  ],
  legalName: "Lavish Travels & Tours (Pvt) Ltd",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.lavishtravelsa.co.za",
  description:
    "South African luxury travel agency offering private sightseeing tours in Cape Town, Big Five safaris, flight-tracked airport transfers (CPT, JNB, DUR), executive chauffeur hire, and self-drive car rental.",

  // --- Contact -------------------------------------------------------------
  telephone: "+27 62 401 5042",
  telephoneHref: "tel:+27624015042",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "27624015042",
  email: "ilavishtravels@gmail.com",

  // --- Address (Matches verified Google Business Profile in Cape Town) -----
  address: {
    street: "Victoria & Alfred Waterfront",
    locality: "Cape Town",
    region: "Western Cape",
    postalCode: "8001",
    country: "ZA",
  },

  // --- Registration (ECTA s.43) -------------------------------------------
  companyRegistration: "",
  vatNumber: "",

  // --- Accreditation ------------------------------------------------------
  accreditations: {
    tgcsa: "",
    satsa: "",
    asata: "",
  },

  // --- Operating ----------------------------------------------------------
  openingHours: "Mo-Su 00:00-23:59",
  currency: "ZAR",
  locale: "en-ZA",

  areaServed: [
    "South Africa",
    "Cape Town",
    "Stellenbosch",
    "Franschhoek",
    "Garden Route",
    "Johannesburg",
    "Sandton",
    "Pretoria",
    "Durban",
    "Kruger National Park",
    "Victoria Falls",
  ],

  // --- Social Profiles (used by schema.org structured data and footer) -----
  facebook: "https://www.facebook.com/profile.php?id=61596704120699",
  socials: [
    "https://www.facebook.com/profile.php?id=61596704120699",
  ] as string[],
} as const;

/** Absolute URL for a site-relative path — required by structured data. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}
