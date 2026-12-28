import { images } from "./images";
export interface Itinerary {
  slug: string; title: string; days: number; nights?: number; summary: string; image: string; imageAlt?: string;
  destinations: string[]; experiences: string[]; plan: ItineraryDay[];
  route?: string; startingPrice?: string; ctaLabel?: string;
  highlights?: { title: string; description: string }[];
  gallery?: { src: string; alt: string }[];
  pricing?: {
    explanation: string;
    note: string;
    residentsNote: string;
    rates: { season: string; fourPlus: string; twoGuests: string; singleSupplement: string }[];
  };
  inclusions?: string[];
  exclusions?: string[];
}
export interface ItineraryDay {
  title: string;
  text: string;
  details?: string[];
  overnight?: string;
}

export const itineraries: Itinerary[] = [
  { slug: "nairobi-maasai-mara", title: "Nairobi & Maasai Mara", days: 4, image: images.itineraries.maraSafari,
    summary: "A first safari in Kenya's most famous reserve, with a taste of Nairobi.",
    destinations: ["nairobi", "maasai-mara"], experiences: ["safari", "wildlife", "culture"],
    plan: [
      { title: "Arrive in Nairobi", text: "Meet your guide and visit Nairobi National Park or the Giraffe Centre before settling in." },
      { title: "Journey to the Maasai Mara", text: "Travel by road or light aircraft to the Mara, with an afternoon game drive." },
      { title: "Full day in the Mara", text: "Game drives at dawn and dusk, with a bush breakfast and optional community visit." },
      { title: "Return to Nairobi", text: "A final morning drive, then transfer back for your onward journey." },
    ] },
  { slug: "mount-kenya-nanyuki", title: "Mount Kenya & Nanyuki", days: 5, image: images.itineraries.mountKenya,
    summary: "Highland scenery, conservancy wildlife and the slopes of Africa's second-highest peak.",
    destinations: ["nairobi", "nanyuki", "mount-kenya", "nyeri"], experiences: ["mountain", "wildlife", "adventure"],
    plan: [
      { title: "Nairobi to Nanyuki", text: "Drive north through tea and coffee country, with a stop at the equator." },
      { title: "Conservancy day", text: "Game drives and a chimpanzee sanctuary visit in Ol Pejeta." },
      { title: "Mount Kenya foothills", text: "Guided hiking on the lower slopes with moorland and forest views." },
      { title: "Highland leisure", text: "Horse riding, walking or a farm visit, tailored to your pace." },
      { title: "Return to Nairobi", text: "Scenic drive back via Nyeri." },
    ] },
  { slug: "naivasha-nakuru", title: "Naivasha & Nakuru", days: 3, image: images.itineraries.riftValley,
    summary: "A Rift Valley short break of lakes, cliffs, rhino and birdlife.",
    destinations: ["nairobi", "naivasha", "nakuru"], experiences: ["wildlife", "adventure", "family"],
    plan: [
      { title: "Lake Naivasha", text: "Boat ride among hippos and birds, then walking or cycling in Hell's Gate." },
      { title: "Lake Nakuru", text: "Game drives for rhino and birdlife, with viewpoints across the Rift Valley." },
      { title: "Return to Nairobi", text: "Optional stop at Menengai Crater before heading back." },
    ] },
  { slug: "mombasa-diani", title: "Mombasa & Diani", days: 5, image: images.itineraries.coastEscape,
    summary: "Swahili history in Old Town followed by beach days on the south coast.",
    destinations: ["mombasa", "diani"], experiences: ["beach", "culture", "family"],
    plan: [
      { title: "Arrive in Mombasa", text: "Walk Old Town and tour Fort Jesus." },
      { title: "Transfer to Diani", text: "Cross to the south coast and settle by the beach." },
      { title: "Marine day", text: "Dhow trip and snorkelling in Kisite-Mpunguti Marine Park." },
      { title: "Beach and forest", text: "Visit Colobus Conservation or kite-surf, then unwind." },
      { title: "Departure", text: "Final swim and transfer to the airport." },
    ] },
  { slug: "kilifi-watamu-malindi", title: "Kilifi, Watamu & Malindi", days: 4, image: images.itineraries.kenyaCoast,
    summary: "A quieter north-coast route of creeks, reefs, ruins and red canyons.",
    destinations: ["kilifi", "watamu", "malindi"], experiences: ["beach", "wildlife", "culture"],
    plan: [
      { title: "Kilifi", text: "Relax by the creek, visit Mnarani ruins and watch the sunset." },
      { title: "Watamu", text: "Marine park snorkelling and a turtle conservation visit." },
      { title: "Gede & Mida Creek", text: "Explore the Gede Ruins and paddle through mangroves." },
      { title: "Malindi", text: "Vasco da Gama Pillar and an excursion to the Marafa Depression." },
    ] },
  { slug: "kenya-safari-coast", title: "Kenya Safari & Coast", days: 7, image: images.itineraries.kenyaSafari,
    summary: "The classic combination: Maasai Mara wildlife followed by Indian Ocean beaches.",
    destinations: ["nairobi", "maasai-mara", "diani"], experiences: ["safari", "beach", "honeymoon"],
    plan: [
      { title: "Arrive in Nairobi", text: "Meet your guide and rest after travel." },
      { title: "Fly to the Maasai Mara", text: "Afternoon game drive on arrival." },
      { title: "Mara game drives", text: "A full day on the plains, with optional balloon safari." },
      { title: "Mara and community", text: "Morning drive and an optional cultural visit." },
      { title: "Fly to the coast", text: "Connect via Nairobi to Diani and head for the beach." },
      { title: "Coast leisure", text: "Dhow trip, snorkelling or simply rest." },
      { title: "Departure", text: "Transfer to the airport for your flight home." },
    ] },
  { slug: "signature-journey-kenya-heartland", title: "The Signature Journey: Kenya's Heartland of Luxury", days: 6, image: images.itineraries.maraSafari,
    summary: "A Kenya journey linking Nairobi, Amboseli, Lake Naivasha and the Maasai Mara.",
    destinations: ["nairobi", "amboseli", "naivasha", "maasai-mara"], experiences: ["safari", "family"],
    plan: [
      { title: "Arrive Nairobi", text: "Welcome and onward journey planning." }, { title: "Amboseli", text: "Explore wildlife country beneath Kilimanjaro." },
      { title: "Lake Naivasha", text: "Rift Valley scenery and time on the lake." }, { title: "Nairobi connection", text: "Continue toward the Maasai Mara." },
      { title: "Maasai Mara", text: "Two safari days shaped around wildlife and pace." }, { title: "Departure", text: "Final game-viewing opportunity and onward transfer." },
    ] },
  { slug: "east-africa-grand-safari", title: "The East Africa Grand Safari", days: 8, image: images.safari,
    summary: "A broader East Africa safari concept combining Kenya and Tanzania highlights.",
    destinations: ["maasai-mara", "serengeti", "ngorongoro-crater"], experiences: ["safari", "wildlife"],
    plan: [
      { title: "Kenya arrival", text: "Connect to the first Kenya safari region." }, { title: "Maasai Mara", text: "Explore the Mara landscape and wildlife." },
      { title: "Transfer", text: "Cross-border arrangements and onward travel." }, { title: "Serengeti", text: "Savannah game viewing." },
      { title: "Serengeti", text: "Further time for wildlife and landscape." }, { title: "Ngorongoro", text: "Highland and crater experiences." },
      { title: "Northern Tanzania", text: "Leisure and final safari activity." }, { title: "Departure", text: "Airport transfer." },
    ] },
  { slug: "coastal-escape-to-diani-beach", title: "Coastal Escape to Diani Beach", days: 4, image: images.itineraries.coastEscape,
    summary: "A short coastal stay from Mombasa to Diani.",
    destinations: ["mombasa", "diani"], experiences: ["beach", "culture"],
    plan: [
      { title: "Arrive Mombasa", text: "Optional Old Town and Fort Jesus visit." }, { title: "Diani", text: "Beach arrival and leisure." },
      { title: "Coastal experience", text: "Choose marine, dhow or relaxed beach activities." }, { title: "Departure", text: "Transfer onward." },
    ] },
  { slug: "great-rift-valley-getaway", title: "The Great Rift Valley Getaway", days: 3, image: images.itineraries.riftValley,
    summary: "A short Rift Valley escape linking Naivasha and Nakuru.",
    destinations: ["naivasha", "nakuru"], experiences: ["wildlife", "adventure"],
    plan: [
      { title: "Naivasha", text: "Lake and scenic Rift Valley experiences." }, { title: "Nakuru", text: "Park wildlife and viewpoint exploration." },
      { title: "Return", text: "Optional scenic stops and return transfer." },
    ] },
  {
    slug: "7-days-classic-kenya-luxury-safari",
    title: "7 Days / 6 Nights Classic Kenya Luxury Safari",
    days: 7,
    nights: 6,
    image: "/images/authentic/safari-elephants.webp",
    imageAlt: "Elephants and calves crossing open savannah",
    summary: "Experience the ultimate Kenyan adventure with The Essence Vacations. From the snow-capped backdrop of Mount Kilimanjaro in Amboseli to the scenic waters of Lake Naivasha and the world-famous plains of the Maasai Mara, this curated journey blends thrilling wildlife encounters with handpicked luxury stays.",
    destinations: ["amboseli", "naivasha", "maasai-mara"],
    experiences: ["safari", "wildlife", "adventure"],
    route: "Amboseli – Lake Naivasha – Maasai Mara",
    startingPrice: "USD 1,850 per person sharing",
    ctaLabel: "Explore This Safari",
    gallery: [
      { src: "/images/authentic/safari-elephants.webp", alt: "Elephants and calves crossing open savannah" },
      { src: "/images/authentic/lake-boat-excursion.webp", alt: "A group wearing life jackets aboard a boat on a lake" },
      { src: "/images/authentic/safari-lion.webp", alt: "Lion walking through open grassland with a safari vehicle nearby" },
      { src: "/images/authentic/safari-evening.webp", alt: "Open-air dinner and campfire at a safari lodge after sunset" },
    ],
    highlights: [
      { title: "Amboseli National Park", description: "Iconic elephant herds set against sweeping views of Mount Kilimanjaro." },
      { title: "Lake Naivasha & Crescent Island", description: "A scenic boat safari and guided walking tour among giraffes, zebras and antelopes." },
      { title: "Hell's Gate National Park", description: "Dramatic cliffs, geothermal gorges and optional cycling adventures." },
      { title: "Maasai Mara National Reserve", description: "Big Five game drives across the reserve." },
      { title: "Handpicked luxury stays", description: "Hunter's Luxury Manor, Osotua Luxury Resort and PrideInn Mara Camp & Cottages." },
    ],
    pricing: {
      explanation: "Rates are indicative for international non-resident guests travelling in a private 4x4 Safari Land Cruiser and include full-board accommodation, park fees and guided game drives.",
      note: "Peak-season rates reflect higher seasonal lodge tariffs and the Maasai Mara National Reserve high-season entry fee (USD 200 per adult/day vs. USD 100 in green season).",
      residentsNote: "East African citizens and residents should contact The Essence Vacations for a tailored KES quotation.",
      rates: [
        { season: "Green / Low Season (Jan 1 – Jun 30)", fourPlus: "From USD 1,850", twoGuests: "From USD 2,200", singleSupplement: "+ USD 380" },
        { season: "Peak / Migration Season (Jul 1 – Dec 31)", fourPlus: "From USD 2,150", twoGuests: "From USD 2,520", singleSupplement: "+ USD 480" },
      ],
    },
    plan: [
      {
        title: "Arrival at JKIA and transfer to Amboseli",
        text: "Meet your safari guide at Jomo Kenyatta International Airport for a personalised briefing, then drive south across the Athi Plains towards Amboseli.",
        details: [
          "Check in at Hunter's Luxury Manor.",
          "Enjoy lunch and relax by the pool before an introductory afternoon game drive.",
        ],
        overnight: "Hunter's Luxury Manor, Amboseli — full board.",
      },
      {
        title: "Full-day game drive in Amboseli National Park",
        text: "Wake to sunrise views of Mount Kilimanjaro and set off on an early morning game drive.",
        details: [
          "Explore Amboseli's swamps and open plains, known for elephants, lions, cheetahs, buffaloes and more than 400 bird species.",
          "Enjoy a picnic lunch inside the park, then return to the manor for sundowners and dinner.",
        ],
        overnight: "Hunter's Luxury Manor, Amboseli — full board.",
      },
      {
        title: "Amboseli to Lake Naivasha and Crescent Island Walk",
        text: "Drive northwest into the Great Rift Valley, pausing at the viewpoint for panoramic photos.",
        details: [
          "Check in at Osotua Luxury Resort and enjoy lunch.",
          "Take a boat ride on Lake Naivasha to spot hippos and fish eagles, then visit Crescent Island for a guided walk among giraffes, waterbucks and zebras.",
        ],
        overnight: "Osotua Luxury Resort, Naivasha — full board.",
      },
      {
        title: "Hell's Gate National Park adventure",
        text: "After breakfast, explore Hell's Gate's dramatic cliffs, volcanic plugs and geothermal steam vents by safari vehicle or on an optional guided bicycle ride.",
        details: [
          "Return to Osotua Luxury Resort for lunch and time to relax by the pools.",
          "An optional visit to Olkaria Geothermal Spa is available.",
        ],
        overnight: "Osotua Luxury Resort, Naivasha — full board.",
      },
      {
        title: "Lake Naivasha to Maasai Mara National Reserve",
        text: "Depart Naivasha after breakfast and travel through the Great Rift Valley via Narok, ascending into the Maasai Mara.",
        details: [
          "Check in at PrideInn Mara Camp & Cottages and enjoy lunch.",
          "Set out on an afternoon game drive in search of the Big Five.",
        ],
        overnight: "PrideInn Mara Camp & Cottages, Maasai Mara — full board.",
      },
      {
        title: "Full-day Maasai Mara safari experience",
        text: "Explore the Maasai Mara ecosystem with morning and afternoon game drives, or choose a full-day expedition with a bush picnic lunch.",
        details: [
          "Look for lions, leopards, cheetahs, elephants, rhinos and plains game across the Mara.",
          "Optional experiences include an early morning hot-air balloon safari or a cultural visit to a traditional Maasai village.",
        ],
        overnight: "PrideInn Mara Camp & Cottages, Maasai Mara — full board.",
      },
      {
        title: "Maasai Mara to Nairobi",
        text: "Enjoy a sunrise breakfast overlooking the Talek River, check out and begin the return drive to Nairobi.",
        details: ["Drop-off at your city hotel or Jomo Kenyatta International Airport for your onward departure."],
      },
    ],
    inclusions: [
      "All airport transfers, including JKIA pick-up and drop-off.",
      "Six nights' luxury accommodation: two nights in Amboseli, two nights in Naivasha and two nights in the Maasai Mara.",
      "Full-board meals: breakfast, lunch and dinner.",
      "Private transport in a custom 4x4 Safari Land Cruiser with a pop-up roof.",
      "Services of an experienced, English-speaking professional driver-guide.",
      "Park and conservancy entrance fees for Amboseli, Crescent Island, Hell's Gate and the Maasai Mara.",
      "Lake Naivasha boat transfer to Crescent Island.",
      "Bottled drinking water during game drives.",
    ],
    exclusions: [
      "International flights and Kenyan Electronic Travel Authorisation (eTA).",
      "Optional activities, including hot-air balloon safari, Maasai village visit, Hell's Gate bicycle hire and Olkaria Spa entry.",
      "Alcoholic and soft beverages at lodges and camps.",
      "Travel and medical insurance.",
      "Personal expenses, laundry and gratuities.",
    ],
  },
];
export const getItinerary = (slug: string) => itineraries.find((i) => i.slug === slug);
