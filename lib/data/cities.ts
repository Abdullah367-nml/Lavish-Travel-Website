/**
 * City landing-page content for /chauffeur/{city} and /car-hire/{city}.
 *
 * Section 4 is explicit that these must never be templated duplicate text
 * — near-duplicate city pages are the classic way a travel site gets its
 * local landing pages ignored by search engines. So each city carries its
 * own copy for both services, written about that city specifically.
 */
export type City = {
  slug: string;
  name: string;
  province: string;
  /** Nearest airport IATA code. */
  airportCode: string;
  airportName: string;
  /** Unique copy for the chauffeur service in this city. */
  chauffeurIntro: string;
  chauffeurBody: string[];
  /** Unique copy for self-drive hire in this city. */
  carHireIntro: string;
  carHireBody: string[];
  /** City-specific FAQs for chauffeur hire. */
  chauffeurFaqs?: { question: string; answer: string }[];
  /** City-specific FAQs for self-drive car hire. */
  carHireFaqs?: { question: string; answer: string }[];
  /** Destination slugs whose tours are relevant from this city. */
  nearbyDestinationSlugs: string[];
  /** Transfer route slugs starting or ending here. */
  transferRouteSlugs: string[];
  /** Areas covered at the standard rate. */
  areasCovered: string[];
};

export const cities: City[] = [
  {
    slug: "johannesburg",
    name: "Johannesburg",
    province: "Gauteng",
    airportCode: "JNB",
    airportName: "OR Tambo International Airport",
    chauffeurIntro:
      "Johannesburg runs on the car. There is no meaningful metro for business districts, distances between Sandton, Rosebank, the CBD and Midrand are real, and the traffic on the M1 is unforgiving. A chauffeur here is not indulgence, it is logistics.",
    chauffeurBody: [
      "Most of our Johannesburg work is corporate: roadshows across three or four office parks in a day, client hosting, and airport runs timed against flights out of OR Tambo. Drivers know which routes fail at which hour, which matters more here than in any other South African city.",
      "The practical case for an hourly booking rather than point-to-point transfers is strong in Gauteng. If your day involves more than two stops, a driver waiting with your bags in the boot works out cheaper and considerably less stressful than three separate pickups.",
      "Security is the other reason clients book here rather than hail. Our drivers are vetted, the vehicles are tracked, and there is no waiting on a kerb in an unfamiliar part of the city at night.",
    ],
    carHireIntro:
      "Self-drive from Johannesburg makes most sense as the start of a longer journey — the Panorama Route and Kruger are a comfortable day east, and the roads out of Gauteng are good.",
    carHireBody: [
      "Within the city, self-drive is harder to recommend to a first-time visitor. Signage is inconsistent, the highway interchanges are complex, and minibus taxi behaviour takes acclimatising to. If Johannesburg is only a transit stop, take a chauffeur.",
      "If you are heading to Kruger, a Fortuner or similar is the sensible choice: the raised ride height matters on gravel approach roads, and self-drive inside the national park is genuinely one of the best ways to experience it.",
      "We deliver to OR Tambo, Lanseria, or any Johannesburg or Sandton hotel, and we will collect from a different city if you are driving one way.",
    ],
    nearbyDestinationSlugs: [
      "johannesburg",
      "kruger-national-park",
      "panorama-route",
      "victoria-falls",
    ],
    transferRouteSlugs: [
      "or-tambo-to-sandton",
      "or-tambo-to-johannesburg-cbd",
      "or-tambo-to-midrand",
      "sandton-to-pretoria",
    ],
    areasCovered: [
      "Sandton",
      "Rosebank",
      "Johannesburg CBD",
      "Midrand",
      "Waterfall City",
      "Fourways",
      "Melrose Arch",
      "Bryanston",
    ],
    chauffeurFaqs: [
      {
        question: "How long does an airport transfer take from OR Tambo (JNB) to Sandton?",
        answer:
          "Outside peak traffic, the drive from OR Tambo International Airport to Sandton takes roughly 30 to 40 minutes via the R24 and N3/M1. During morning (06:30–08:30) and afternoon (16:00–18:30) peak hours, allow 55 to 70 minutes.",
      },
      {
        question: "Can I book an executive chauffeur for a full business day across Johannesburg and Midrand?",
        answer:
          "Yes. Our corporate roadshow bookings provide a dedicated Mercedes-Benz E-Class, BMW 5 Series or V-Class with a PDP-certified chauffeur who waits on-site between meetings across Sandton, Rosebank, Midrand and Pretoria.",
      },
      {
        question: "Do your Johannesburg drivers offer private guided tours of Soweto and the Apartheid Museum?",
        answer:
          "Yes. We assign registered local driver-guides for half-day and full-day cultural tours covering Soweto, Vilakazi Street, the Hector Pieterson Memorial, Constitution Hill and the Apartheid Museum.",
      },
    ],
    carHireFaqs: [
      {
        question: "Can you deliver a self-drive 4x4 or SUV directly to OR Tambo Airport or my Sandton hotel?",
        answer:
          "Yes. We deliver self-drive vehicles directly to OR Tambo International Airport, Lanseria Airport, or any hotel in Sandton, Rosebank and Midrand with all rental paperwork prepared in advance.",
      },
      {
        question: "Which vehicle is best for driving from Johannesburg to Kruger National Park?",
        answer:
          "We recommend the Toyota Fortuner 4x4 or a luxury SUV. The elevated seating position gives you much better wildlife viewing height inside Kruger National Park and handles gravel game-reserve roads comfortably.",
      },
    ],
  },
  {
    slug: "cape-town",
    name: "Cape Town",
    province: "Western Cape",
    airportCode: "CPT",
    airportName: "Cape Town International Airport",
    chauffeurIntro:
      "Cape Town is compact but the good stuff is spread along the coast and over the mountain. A driver turns the Peninsula, the Winelands and the whale coast from three logistical problems into three easy days.",
    chauffeurBody: [
      "The strongest argument for a chauffeur in Cape Town is the Winelands. South Africa enforces a 0.05% blood-alcohol limit and the drive back to the city is on a busy motorway — nobody in your party should be counting tastings. It is the single most common reason clients book us here.",
      "The second is the passes. Chapman's Peak Drive and Kloof Nek are spectacular and demand attention, which means the driver sees least of them. Our Cape Town drivers double as guides, so the commentary comes with the route.",
      "Parking is the quiet third reason. The V&A Waterfront, Camps Bay and Kalk Bay are all difficult in season, and a driver simply drops you at the door.",
    ],
    carHireIntro:
      "Cape Town is the one South African city where self-drive is genuinely pleasant. Distances are short, the coastal roads are a pleasure, and signage to the obvious destinations is good.",
    carHireBody: [
      "A sedan is enough for the city, the Peninsula and the Winelands — none of it needs ground clearance. If you are continuing along the Garden Route, an SUV is more comfortable over a week and takes the luggage without argument.",
      "Two local notes. Chapman's Peak Drive is a toll road and closes in high wind or after rockfalls, so check before committing to it. And load shedding can take traffic lights out, in which case a dead intersection is treated as a four-way stop.",
      "We deliver to Cape Town International, the Waterfront, or any city hotel, and we can collect in Port Elizabeth if you are driving the Garden Route one way.",
    ],
    nearbyDestinationSlugs: [
      "cape-town",
      "cape-winelands",
      "garden-route",
    ],
    transferRouteSlugs: [
      "cape-town-airport-to-city-centre",
      "cape-town-airport-to-camps-bay",
      "cape-town-airport-to-stellenbosch",
    ],
    areasCovered: [
      "City Bowl",
      "V&A Waterfront",
      "Camps Bay",
      "Clifton",
      "Sea Point",
      "Constantia",
      "Hout Bay",
      "Stellenbosch",
    ],
    chauffeurFaqs: [
      {
        question: "How far is Cape Town International Airport (CPT) from the V&A Waterfront and Camps Bay?",
        answer:
          "Cape Town International Airport is roughly 22 km (25 minutes) from the V&A Waterfront and City Bowl, and 30 km (35 minutes) over Kloof Nek to Camps Bay and Clifton. All our CPT airport transfers are flight-tracked with fixed pricing.",
      },
      {
        question: "Can we hire a private driver-guide in Cape Town for Table Mountain, Cape Point and Boulders Beach?",
        answer:
          "Yes. Our private Cape Town chauffeur-guides conduct full-day sightseeing tours covering Table Mountain, Chapman's Peak Drive, the Cape of Good Hope, Boulders Beach African Penguins, and the Stellenbosch & Franschhoek Winelands.",
      },
      {
        question: "What happens if the Table Mountain cableway is closed due to wind on our booked tour day?",
        answer:
          "Because your tour and chauffeur are 100% private, we monitor the weather and can swap your Cape Peninsula, Winelands, or City itinerary days around so you ascend Table Mountain on the clearest, calmest morning.",
      },
    ],
    carHireFaqs: [
      {
        question: "Can I pick up a rental car in Cape Town and drop it off at the end of the Garden Route?",
        answer:
          "Yes. We arrange one-way self-drive rentals where your vehicle is delivered to your Cape Town hotel or CPT Airport and collected in Gqeberha (Port Elizabeth) or George after you complete the Garden Route.",
      },
      {
        question: "Is an International Driving Permit required for tourists renting a car in Cape Town?",
        answer:
          "If your home driving licence is printed in English and carries a photograph, it is valid in South Africa without an extra permit. If your licence is in another language, an International Driving Permit is required alongside it.",
      },
    ],
  },
  {
    slug: "durban",
    name: "Durban",
    province: "KwaZulu-Natal",
    airportCode: "DUR",
    airportName: "King Shaka International Airport",
    chauffeurIntro:
      "Durban is a working port and a conference city with a subtropical beachfront attached. Most of our work here is the ICC, the Umhlanga hotel strip, and the run up the coast.",
    chauffeurBody: [
      "King Shaka sits well north of the city, which makes Umhlanga the shorter and more popular transfer and the Golden Mile the longer one. Both are straightforward on the M4 outside peak.",
      "Conference and incentive work dominates. We routinely run multiple vehicles against a single delegate manifest between King Shaka, the ICC and the beachfront hotels, with one point of contact rather than a driver per booking.",
      "The Midlands Meander and the Drakensberg are the two day trips worth a driver. The Drakensberg is a three-hour run inland and the mountain roads at the end of it are not the place to be navigating from a phone.",
    ],
    carHireIntro:
      "Self-drive from Durban opens up the north coast, the Midlands and the Drakensberg, all on good roads and all within a comfortable half day.",
    carHireBody: [
      "The city itself is easy enough to drive, and the M4 coastal road north through Umhlanga and Ballito is a genuinely nice drive rather than a commute.",
      "If the Drakensberg is on your list, take an SUV. The approach roads to the trailheads in the Northern Berg are gravel in places and the ground clearance earns its keep.",
      "Note that the Hluhluwe-iMfolozi and iSimangaliso reserves to the north are within self-drive range and are malaria-low-risk rather than malaria-free — worth a word with a travel clinic if you are heading up there.",
    ],
    nearbyDestinationSlugs: ["drakensberg"],
    transferRouteSlugs: ["king-shaka-to-umhlanga", "king-shaka-to-durban-cbd"],
    areasCovered: [
      "Umhlanga Rocks",
      "Umhlanga Ridge",
      "La Lucia",
      "Ballito",
      "Durban CBD",
      "Golden Mile",
      "Morningside",
      "Westville",
    ],
    chauffeurFaqs: [
      {
        question: "How long is the airport transfer from King Shaka International (DUR) to Umhlanga Rocks?",
        answer:
          "King Shaka International Airport is located just 18 km north of Umhlanga Rocks—a quick 20-minute transfer. Transfers to Durban CBD, the ICC and the Golden Mile take approximately 35 minutes.",
      },
      {
        question: "Do you provide private chauffeur transfers from Durban to the Drakensberg or Safari lodges?",
        answer:
          "Yes. We provide private SUV and minibus transfers from King Shaka Airport or Umhlanga hotels directly to the Central and Northern Drakensberg, Midlands Meander, and Hluhluwe-iMfolozi game lodges.",
      },
    ],
    carHireFaqs: [
      {
        question: "Do I need an SUV for driving from Durban to the Drakensberg?",
        answer:
          "The N3 highway from Durban is paved, but approach roads to several Drakensberg mountain resorts and trailheads include steep gradients and gravel sections where a Toyota Fortuner or luxury SUV provides superior comfort.",
      },
    ],
  },
  {
    slug: "pretoria",
    name: "Pretoria",
    province: "Gauteng",
    airportCode: "JNB",
    airportName: "OR Tambo International Airport",
    chauffeurIntro:
      "Pretoria is the administrative capital, which shapes the work: embassies, government departments, the university, and a steady flow of diplomatic and corporate transfers to OR Tambo.",
    chauffeurBody: [
      "The R21 between OR Tambo and Pretoria is the most reliable airport corridor in Gauteng, and the run is more predictable than the equivalent trip into Sandton. Our fixed price covers any Pretoria address, Centurion and Hatfield included.",
      "Discretion matters disproportionately in this city. Drivers on diplomatic and government work are briefed accordingly, and we will hold a vehicle on standby for the length of a meeting rather than turning the trip into two bookings.",
      "For anyone here in late September or October, the jacarandas are worth a slow drive through the older suburbs. Ask your driver to route through Waterkloof or Brooklyn.",
    ],
    carHireIntro:
      "Pretoria is an easier city to drive than Johannesburg — wider roads, more logical layout, and considerably less congestion outside the R21 and N1 peaks.",
    carHireBody: [
      "It also works well as a quieter base for Gauteng generally, with the Cradle of Humankind and the Magaliesberg both under an hour away.",
      "A sedan is entirely sufficient here. Step up to an SUV only if you are continuing north towards Limpopo or the Waterberg, where gravel starts appearing on lodge approach roads.",
      "We deliver to OR Tambo, Wonderboom, or any Pretoria or Centurion address.",
    ],
    nearbyDestinationSlugs: ["johannesburg", "panorama-route", "kruger-national-park"],
    transferRouteSlugs: ["or-tambo-to-pretoria", "sandton-to-pretoria"],
    areasCovered: [
      "Hatfield",
      "Brooklyn",
      "Waterkloof",
      "Menlyn",
      "Centurion",
      "Pretoria CBD",
      "Lynnwood",
      "Silver Lakes",
    ],
    chauffeurFaqs: [
      {
        question: "How long does a private transfer take from OR Tambo International Airport to Pretoria?",
        answer:
          "Via the R21 highway, the transfer from OR Tambo Airport to Pretoria (Hatfield, Brooklyn, Waterkloof, Menlyn or Centurion) takes approximately 45 to 55 minutes and is the most reliable highway corridor in Gauteng.",
      },
      {
        question: "Do you handle diplomatic and embassy chauffeur bookings in Pretoria?",
        answer:
          "Yes. We regularly serve embassies, diplomatic missions and corporate delegations in Waterkloof, Arcadia and Hatfield with vetted, discreet chauffeurs and executive Mercedes-Benz sedans and V-Class vans.",
      },
    ],
    carHireFaqs: [
      {
        question: "Can you deliver a rental car directly to a hotel or residence in Pretoria or Centurion?",
        answer:
          "Yes. We deliver self-drive executive sedans and SUVs to any hotel, embassy or residence in Pretoria, Menlyn, Brooklyn and Centurion, or meet you on arrival at OR Tambo International Airport.",
      },
    ],
  },
  {
    slug: "stellenbosch",
    name: "Stellenbosch",
    province: "Western Cape",
    airportCode: "CPT",
    airportName: "Cape Town International Airport",
    chauffeurIntro:
      "Forty minutes east of Cape Town, Stellenbosch, Franschhoek and Paarl form the culinary and wine capital of South Africa. A dedicated chauffeur lets your party enjoy every cellar tasting and mountain pass without watching the clock or the legal limit.",
    chauffeurBody: [
      "South Africa strictly enforces a 0.05% blood-alcohol limit, and the roads connecting Stellenbosch, the Helshoogte Pass, Franschhoek and Cape Town are winding and busy. Booking a private chauffeur for a full Winelands day means nobody in your group is stuck being the designated driver.",
      "Our Winelands driver-guides know the estates intimately — from historic Cape Dutch cellars along the R44 and Jonkershoek Valley to boutique hillside vineyards in Franschhoek that large tour buses cannot access. We pace the day around your lunch reservation and tasting preferences.",
      "We also run direct, fixed-rate airport transfers between Cape Town International Airport (CPT) and all Stellenbosch, Spier, Delaire Graff, Boschendal and Franschhoek hotels — only 35 minutes from the arrivals terminal along the N2 and R310.",
    ],
    carHireIntro:
      "If you are staying several nights at a wine estate in Stellenbosch or Franschhoek, a self-drive luxury sedan or SUV gives you the freedom to explore farm markets, golf courses and coastal roads to Hermanus at your own rhythm.",
    carHireBody: [
      "The roads throughout the Cape Winelands are paved and scenic — the Helshoogte Pass between Stellenbosch and Boschendal and the Franschhoek Pass towards Elgin are two of the finest drives in the Western Cape.",
      "Many guests combine the best of both worlds: renting a self-drive vehicle for morning sightseeing, golf or continuing onto the Garden Route, while booking one of our private chauffeurs specifically for their wine-tasting and fine-dining days.",
      "We deliver self-drive vehicles directly to Cape Town International Airport or to your boutique hotel or wine estate in Stellenbosch, Franschhoek and Paarl.",
    ],
    nearbyDestinationSlugs: [
      "cape-winelands",
      "cape-town",
      "garden-route",
    ],
    transferRouteSlugs: [
      "cape-town-airport-to-stellenbosch",
      "cape-town-airport-to-city-centre",
      "cape-town-airport-to-camps-bay",
    ],
    areasCovered: [
      "Stellenbosch Central",
      "Franschhoek Valley",
      "Paarl",
      "Helshoogte Pass",
      "Jonkershoek Valley",
      "Devon Valley",
      "Somerset West",
      "Constantia",
    ],
    chauffeurFaqs: [
      {
        question: "How far is Stellenbosch from Cape Town International Airport (CPT)?",
        answer:
          "Stellenbosch is only 35 km (approx. 35 minutes) from Cape Town International Airport via the N2 and R310. Franschhoek is roughly 60 minutes from the airport. We offer direct meet-and-greet transfers to all Winelands estates.",
      },
      {
        question: "Can we customize which wine estates we visit on a private Stellenbosch & Franschhoek chauffeur tour?",
        answer:
          "Absolutely. Whether you already hold reservations at estates like Delaire Graff, Tokara, Babylonstoren or Haute Cabrière, or want your driver-guide to recommend hidden family-owned cellars, the itinerary is 100% tailored to you.",
      },
      {
        question: "Will the chauffeur wait for us during a late dinner in Stellenbosch or Franschhoek?",
        answer:
          "Yes. Evening dining transfers are one of our most requested services in the Winelands, ensuring a safe, comfortable return to your Stellenbosch estate or Cape Town hotel after a multi-course tasting menu.",
      },
    ],
    carHireFaqs: [
      {
        question: "Can you deliver a rental car to our wine estate in Stellenbosch or Franschhoek?",
        answer:
          "Yes. We deliver and collect self-drive luxury sedans and SUVs directly at your hotel or wine estate in Stellenbosch, Franschhoek and Paarl, or at Cape Town International Airport.",
      },
    ],
  },
];
