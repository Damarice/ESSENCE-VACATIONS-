import { images } from "./images";

export type Theme = "city" | "safari" | "mountain" | "beach" | "culture" | "lake";
export interface Destination {
  slug: string;
  name: string;
  country?: string;
  region: string;
  shortDescription: string;
  description: string;
  image: string;
  experiences: string[];
  thingsToDo: string[];
  suggestedDuration: string;
  nearbyDestinations: string[]; // slugs
  bestTime: string;
  whyVisit: string;
  theme: Theme;
  imageAlt?: string;
}

export const destinationCategories = [
  { title: "Safari Adventures", slugs: ["maasai-mara", "amboseli", "samburu", "tsavo", "serengeti", "ngorongoro-crater", "ol-pejeta"] },
  { title: "Beach Escapes", slugs: ["diani", "watamu", "malindi", "zanzibar", "mombasa", "lamu", "kilifi"] },
  { title: "Lakefront & Scenic Getaways", slugs: ["naivasha", "nakuru", "lake-kivu"] },
  { title: "Mountain & Adventure Trails", slugs: ["mount-kenya", "mount-kilimanjaro", "nanyuki", "nyeri", "volcanoes-national-park", "nyungwe-forest"] },
  { title: "Cultural & Heritage Journeys", slugs: ["nairobi", "kajiado", "arusha", "kigali"] },
];

export const destinations: Destination[] = [
  {
    slug: "nairobi", name: "Nairobi", region: "Nairobi County", image: images.destinations.nairobi, theme: "city",
    shortDescription: "A vibrant capital with a national park on its doorstep.",
    description: "Kenya's capital is where most journeys begin. Nairobi pairs a lively food, art and design scene with Nairobi National Park, where lions and rhinos graze against a backdrop of city skyscrapers.",
    whyVisit: "Few capitals let you watch wildlife in the morning and dine at a leading restaurant by evening. It is also the natural starting point for safaris, highland escapes and coastal flights.",
    experiences: ["Wildlife", "Culture", "Family"],
    thingsToDo: ["Game drive in Nairobi National Park", "Visit the Giraffe Centre", "See orphaned elephants at the David Sheldrick Wildlife Trust", "Explore the Nairobi National Museum", "Walk through Karen Blixen's former farmhouse"],
    suggestedDuration: "1–2 nights", nearbyDestinations: ["naivasha", "nyeri", "maasai-mara"], bestTime: "Year-round; January–February and July–October are driest.",
  },
  {
    slug: "nyeri", name: "Nyeri", region: "Central Highlands", image: images.destinations.nyeri, theme: "mountain",
    shortDescription: "Cool highlands, tea country and the Aberdare forests.",
    description: "Set between Mount Kenya and the Aberdare Range, Nyeri is a region of misty moorlands, coffee and tea farms and historic highland lodges with a long hospitality tradition.",
    whyVisit: "It offers a slower, greener side of Kenya, with forest wildlife, crisp mountain air and easy access to Nanyuki and Mount Kenya.",
    experiences: ["Mountain", "Wildlife", "Culture"],
    thingsToDo: ["Explore Aberdare National Park", "Visit working coffee and tea farms", "Walk the highland trails", "See the Paxtu cottage associated with Lord Baden-Powell", "Drive the scenic road toward Mount Kenya"],
    suggestedDuration: "2 nights", nearbyDestinations: ["nanyuki", "mount-kenya", "naivasha"], bestTime: "January–February and June–September.",
  },
  {
    slug: "nanyuki", name: "Nanyuki", region: "Laikipia", image: images.destinations.nanyuki, theme: "mountain",
    shortDescription: "Gateway to Mount Kenya, conservancies and open highland plains.",
    description: "At the foothills of Mount Kenya, Nanyuki is a gateway to highland landscapes, wildlife conservancies and unforgettable outdoor experiences.",
    whyVisit: "Straddling the equator, Nanyuki gives easy access to conservancies such as Ol Pejeta and Lewa, with rhino, big cats and mountain views in a relaxed, uncrowded setting.",
    experiences: ["Wildlife", "Mountain", "Adventure", "Family"],
    thingsToDo: ["Game drives in Ol Pejeta Conservancy", "Visit the Sweetwaters chimpanzee sanctuary", "Stand on the equator line", "Horse riding and guided walks", "Hike toward Mount Kenya's lower slopes"],
    suggestedDuration: "2–3 nights", nearbyDestinations: ["mount-kenya", "nyeri", "samburu"], bestTime: "January–March and June–October.",
  },
  {
    slug: "naivasha", name: "Naivasha", region: "Great Rift Valley", image: images.destinations.naivasha, theme: "safari",
    shortDescription: "A freshwater lake in the heart of the Rift Valley.",
    description: "Lake Naivasha sits at the heart of the Great Rift Valley, ringed by acacia woodland, flower farms and dramatic escarpments. Hippos, birds and walking safaris make it one of Kenya's easiest escapes from Nairobi.",
    whyVisit: "You can cycle among giraffe in Hell's Gate, float among hippos and birdlife on the lake, and be back in Nairobi within a couple of hours.",
    experiences: ["Adventure", "Wildlife", "Family"],
    thingsToDo: ["Cycle or hike in Hell's Gate National Park", "Take a boat trip on Lake Naivasha", "Walk on Crescent Island", "Hike Mount Longonot", "Visit Elsamere, the former home of Joy Adamson"],
    suggestedDuration: "1–2 nights", nearbyDestinations: ["nakuru", "nairobi", "maasai-mara"], bestTime: "Year-round; June–October and January–February are drier.",
  },
  {
    slug: "nakuru", name: "Nakuru", region: "Great Rift Valley", image: images.destinations.nakuru, theme: "safari",
    shortDescription: "Rhino, birdlife and sweeping Rift Valley lookouts.",
    description: "Lake Nakuru National Park is a compact, rewarding park known for black and white rhino, Rothschild's giraffe and exceptional birdlife, with panoramic viewpoints over the lake and the Rift Valley.",
    whyVisit: "It is one of the best places in Kenya to see rhino in the wild, and short distances make for relaxed game drives.",
    experiences: ["Wildlife", "Family", "Culture"],
    thingsToDo: ["Game drives in Lake Nakuru National Park", "Birdwatching along the lake shore", "Visit Baboon Cliff and Out of Africa lookouts", "Explore Menengai Crater", "Pair with Hell's Gate in Naivasha"],
    suggestedDuration: "1 night", nearbyDestinations: ["naivasha", "nyeri", "maasai-mara"], bestTime: "Year-round; birdlife varies with lake levels.",
  },
  {
    slug: "maasai-mara", name: "Maasai Mara", region: "Narok County", image: images.destinations.maasaiMara, theme: "safari", imageAlt: "Lion walking through open grassland with a safari vehicle nearby",
    shortDescription: "Kenya's most celebrated savannah and home of the Great Migration.",
    description: "The Maasai Mara is Kenya's most celebrated wildlife reserve, an expanse of rolling grassland shared with Maasai communities. Lion, leopard, cheetah and vast herds of wildebeest and zebra make it a cornerstone of any Kenya safari.",
    whyVisit: "Dense wildlife year-round, dramatic river crossings during the migration season, and a chance to learn about Maasai culture from local guides.",
    experiences: ["Safari", "Wildlife", "Culture", "Honeymoon"],
    thingsToDo: ["Morning and afternoon game drives", "Watch Mara River crossings in season", "Take a sunrise hot-air balloon safari", "Visit a Maasai community with a local guide", "Enjoy a bush breakfast on the plains"],
    suggestedDuration: "3–4 nights", nearbyDestinations: ["nairobi", "naivasha", "nakuru"], bestTime: "July–October for the migration; January–March also rewarding.",
  },
  {
    slug: "amboseli", name: "Amboseli", region: "Kajiado County", image: images.destinations.amboseli, theme: "safari", imageAlt: "Elephants and calves crossing a green savannah",
    shortDescription: "Elephants beneath the snows of Kilimanjaro.",
    description: "Amboseli is famous for its large elephant herds and unobstructed views of Mount Kilimanjaro across the border in Tanzania. Swamps, open plains and acacia woodland shelter buffalo, hippo, giraffe and abundant birds.",
    whyVisit: "It delivers one of Africa's most photographed scenes: elephants walking in front of Africa's highest mountain, often best at sunrise.",
    experiences: ["Safari", "Wildlife", "Family"],
    thingsToDo: ["Elephant-focused game drives", "Climb Observation Hill for wide views", "Photograph Kilimanjaro at sunrise", "Birdwatching around the swamps", "Cultural visit with local Maasai"],
    suggestedDuration: "2 nights", nearbyDestinations: ["tsavo", "nairobi", "mombasa"], bestTime: "June–October and January–February.",
  },
  {
    slug: "tsavo", name: "Tsavo", region: "Tsavo East & West", image: images.destinations.tsavo, theme: "safari",
    shortDescription: "Vast wilderness, red elephants and ancient lava flows.",
    description: "Tsavo East and Tsavo West together form one of the largest protected areas in Africa. Expect big skies, red-dust elephants, volcanic landscapes and the crystal-clear pools of Mzima Springs.",
    whyVisit: "Tsavo feels remote and untamed, and it sits conveniently between Nairobi and the coast, making it ideal for combining safari and beach.",
    experiences: ["Safari", "Wildlife", "Adventure"],
    thingsToDo: ["Game drives to spot red elephants", "See Lugard Falls on the Galana River", "Visit Mzima Springs", "Explore the Shetani lava flow", "Climb Ngulia or Rhino Valley viewpoints"],
    suggestedDuration: "2–3 nights", nearbyDestinations: ["amboseli", "mombasa", "diani"], bestTime: "June–October and January–February.",
  },
  {
    slug: "samburu", name: "Samburu", region: "Northern Kenya", image: images.destinations.samburu, theme: "safari",
    shortDescription: "Arid northern plains and species found nowhere else in the south.",
    description: "Samburu National Reserve and neighbouring Buffalo Springs and Shaba lie along the Ewaso Ng'iro River. The dry landscape is home to Grevy's zebra, reticulated giraffe, Somali ostrich, beisa oryx and gerenuk, often called the Samburu Special Five.",
    whyVisit: "A different Kenya of red earth, doum palms and rare wildlife, with strong opportunities to meet Samburu communities.",
    experiences: ["Safari", "Wildlife", "Culture"],
    thingsToDo: ["Search for the Samburu Special Five", "Watch elephants along the river", "Look for leopard and cheetah", "Visit a Samburu village", "Take guided bush walks where permitted"],
    suggestedDuration: "2–3 nights", nearbyDestinations: ["nanyuki", "mount-kenya", "nyeri"], bestTime: "June–October and January–March.",
  },
  {
    slug: "mount-kenya", name: "Mount Kenya", region: "Central Kenya", image: images.destinations.mountKenya, theme: "mountain",
    shortDescription: "Africa's second-highest peak, a UNESCO-listed alpine world.",
    description: "Mount Kenya, an extinct volcano with glaciated peaks, rises to 5,199 metres at Batian. The surrounding national park is a UNESCO World Heritage Site of moorland, bamboo forest, glacial tarns and unusual giant lobelias.",
    whyVisit: "Whether you trek to Point Lenana or simply walk the lower slopes, it offers some of the most spectacular scenery in East Africa.",
    experiences: ["Mountain", "Adventure", "Wildlife"],
    thingsToDo: ["Trek to Point Lenana via Sirimon, Naro Moru or Chogoria", "Day hikes on the lower slopes", "Birdwatching in forest and moorland", "Fly-fishing in highland streams", "Stay in a mountain lodge or conservancy"],
    suggestedDuration: "3–5 days", nearbyDestinations: ["nanyuki", "nyeri", "samburu"], bestTime: "January–February and August–September.",
  },
  {
    slug: "diani", name: "Diani", region: "South Coast", image: images.destinations.diani, theme: "beach",
    shortDescription: "White sand and turquoise water on the south coast.",
    description: "Diani Beach is a long stretch of white sand backed by palms and coastal forest. Calm waters and a steady breeze make it a favourite for relaxing, snorkelling, kite-surfing and dhow trips.",
    whyVisit: "It is the classic beach finish after a safari, with warm Indian Ocean water and plenty of ways to be active or entirely idle.",
    experiences: ["Beach", "Honeymoon", "Family", "Adventure"],
    thingsToDo: ["Relax on the beach", "Kite-surf or paddleboard", "Snorkel at Kisite-Mpunguti Marine Park", "Visit Colobus Conservation", "Take a day trip into Shimba Hills"],
    suggestedDuration: "3–5 nights", nearbyDestinations: ["mombasa", "tsavo", "amboseli"], bestTime: "December–March and July–October.",
  },
  {
    slug: "mombasa", name: "Mombasa", region: "Coast", image: images.destinations.mombasa, theme: "culture",
    shortDescription: "Swahili history, spice markets and a working island port.",
    description: "Kenya's second city is a centuries-old trading port. Fort Jesus, a UNESCO World Heritage Site, and the narrow lanes of Old Town reflect a layered Swahili, Arab, Portuguese and Indian past.",
    whyVisit: "It adds history and flavour to a beach holiday, with coastal food that is among the best in the country.",
    experiences: ["Culture", "Beach", "Family"],
    thingsToDo: ["Tour Fort Jesus", "Walk Old Town's lanes and markets", "Taste Swahili street food", "Visit Haller Park", "Stroll the Mama Ngina waterfront"],
    suggestedDuration: "1–2 nights", nearbyDestinations: ["diani", "kilifi", "tsavo"], bestTime: "December–March and July–October.",
  },
  {
    slug: "lamu", name: "Lamu", region: "North Coast", image: images.destinations.lamu, theme: "culture",
    shortDescription: "A car-free Swahili island town of dhows and slow days.",
    description: "Lamu Old Town is Kenya's oldest continuously inhabited Swahili settlement and a UNESCO World Heritage Site. Cars are rare; donkeys and dhows are how life moves along the narrow streets and quiet waterfront.",
    whyVisit: "Lamu rewards slow travel, with carved doors, rooftop sunsets, dhow sailing and the long empty beach at Shela.",
    experiences: ["Culture", "Beach", "Honeymoon"],
    thingsToDo: ["Wander Lamu Old Town", "Sail on a traditional dhow", "Visit Lamu Fort and the museum", "Walk the beach at Shela", "Explore nearby Manda Island"],
    suggestedDuration: "3–4 nights", nearbyDestinations: ["malindi", "watamu", "kilifi"], bestTime: "December–March and July–October.",
  },
  {
    slug: "kilifi", name: "Kilifi", region: "North Coast", image: images.destinations.kilifi, theme: "beach",
    shortDescription: "A creek town with quiet beaches and an artistic spirit.",
    description: "Kilifi sits on a deep tidal creek north of Mombasa, with relaxed beaches, boutique stays and a growing community of artists and makers. Nearby ruins and mangrove creeks add depth to the beach time.",
    whyVisit: "It offers a quieter, more local alternative to busier beach resorts.",
    experiences: ["Beach", "Culture", "Honeymoon"],
    thingsToDo: ["Relax at Bofa Beach", "Visit the Mnarani ruins", "Paddle or sail Kilifi Creek", "Watch sunset over the creek", "Browse local art and craft studios"],
    suggestedDuration: "2–3 nights", nearbyDestinations: ["watamu", "malindi", "mombasa"], bestTime: "December–March and July–October.",
  },
  {
    slug: "watamu", name: "Watamu", region: "North Coast", image: images.destinations.watamu, theme: "beach",
    shortDescription: "Coral reefs, turtles and mangrove-fringed lagoons.",
    description: "Watamu is known for its crescent bays, coral gardens and the protected waters of Watamu Marine National Park. Sea turtles, tropical fish and the mangroves of Mida Creek make it a draw for nature lovers.",
    whyVisit: "Snorkelling and diving are excellent, and the coastal forest and Gede Ruins sit close by.",
    experiences: ["Beach", "Wildlife", "Family", "Adventure"],
    thingsToDo: ["Snorkel in Watamu Marine National Park", "Visit a turtle conservation centre", "Explore the Gede Ruins", "Take a boat trip in Mida Creek", "Walk in Arabuko Sokoke Forest"],
    suggestedDuration: "3–4 nights", nearbyDestinations: ["malindi", "kilifi", "lamu"], bestTime: "December–March and July–October.",
  },
  {
    slug: "malindi", name: "Malindi", region: "North Coast", image: images.destinations.malindi, theme: "beach",
    shortDescription: "Historic coastline, marine park and red-rock canyons.",
    description: "Malindi is one of the oldest towns on the Kenyan coast, with a relaxed beachfront, a marine park and a long history of Indian Ocean trade. Inland, the Marafa Depression's sculpted red and white sandstone offers dramatic scenery.",
    whyVisit: "It combines beaches, history and an unusual landscape within easy reach of Watamu and Lamu.",
    experiences: ["Beach", "Culture", "Adventure"],
    thingsToDo: ["See the Vasco da Gama Pillar", "Snorkel in Malindi Marine National Park", "Visit the Marafa Depression at sunset", "Explore Gede Ruins", "Enjoy Italian-influenced coastal dining"],
    suggestedDuration: "2–3 nights", nearbyDestinations: ["watamu", "kilifi", "lamu"], bestTime: "December–March and July–October.",
  },
  {
    slug: "zanzibar", name: "Zanzibar", country: "Tanzania", region: "Zanzibar Archipelago", image: images.beach, theme: "beach",
    shortDescription: "Indian Ocean beaches, Swahili heritage and spice-island culture.",
    description: "Zanzibar pairs warm Indian Ocean beaches with atmospheric Stone Town streets and a rich Swahili history.",
    whyVisit: "It offers an accessible coastal complement to East African safari journeys.",
    experiences: ["Beach", "Culture", "Honeymoon"],
    thingsToDo: ["Explore Stone Town", "Sail on a dhow", "Visit a spice farm", "Relax on the coast", "Snorkel or dive"],
    suggestedDuration: "3–5 nights", nearbyDestinations: ["diani", "maasai-mara"], bestTime: "June–October and December–February.",
  },
  {
    slug: "serengeti", name: "Serengeti", country: "Tanzania", region: "Northern Tanzania", image: images.safari, theme: "safari",
    shortDescription: "Vast savannah, exceptional wildlife and the Great Migration.",
    description: "The Serengeti is a celebrated East African wildlife landscape with immense plains and year-round game.",
    whyVisit: "It can be combined with Kenya's northern parks for a broader East Africa safari.",
    experiences: ["Safari", "Wildlife"],
    thingsToDo: ["Game drives", "Migration viewing in season", "Balloon safari", "Bush sundowners"],
    suggestedDuration: "3–4 nights", nearbyDestinations: ["maasai-mara", "ngorongoro-crater"], bestTime: "June–October and January–March.",
  },
  {
    slug: "ngorongoro-crater", name: "Ngorongoro Crater", country: "Tanzania", region: "Northern Tanzania", image: images.landscape, theme: "safari",
    shortDescription: "A dramatic highland caldera with concentrated wildlife.",
    description: "Ngorongoro's vast caldera creates one of East Africa's most distinctive safari landscapes.",
    whyVisit: "It is a memorable short safari stop that can form part of a Tanzania or East Africa journey.",
    experiences: ["Safari", "Wildlife", "Culture"],
    thingsToDo: ["Crater floor game drive", "Visit conservation viewpoints", "Explore nearby highlands", "Meet local community hosts where arranged"],
    suggestedDuration: "1–2 nights", nearbyDestinations: ["serengeti"], bestTime: "Year-round; drier months are generally June–October.",
  },
  {
    slug: "ol-pejeta", name: "Ol Pejeta Conservancy", region: "Laikipia County", image: "/images/authentic/safari-elephants.webp", theme: "safari",
    shortDescription: "A highland conservancy known for wildlife and conservation experiences.",
    description: "Ol Pejeta Conservancy lies between the foothills of Mount Kenya and the Aberdares. Its open plains and riverine habitats support diverse wildlife, with conservation experiences available by arrangement.",
    whyVisit: "It pairs rewarding wildlife viewing with a strong focus on conservation in a scenic Laikipia setting.",
    experiences: ["Safari", "Wildlife", "Family", "Culture"],
    thingsToDo: ["Take a guided game drive", "Look for rhino, elephant and plains wildlife", "Learn about conservation at visitor facilities", "Explore the conservancy's highland scenery"],
    suggestedDuration: "1–2 nights", nearbyDestinations: ["nanyuki", "mount-kenya", "nyeri"], bestTime: "January–March and June–October.",
    imageAlt: "Elephants and calves crossing open savannah",
  },
  {
    slug: "lake-kivu", name: "Lake Kivu", country: "Rwanda", region: "Western Rwanda", image: "/images/authentic/lake-boat-excursion.webp", theme: "lake",
    shortDescription: "A tranquil lake shore framed by Rwanda's green hills.",
    description: "Lake Kivu is a large freshwater lake on Rwanda's western border, with quiet beach towns, green hills and opportunities for boat trips and lakeside stays.",
    whyVisit: "It offers a slower scenic counterpoint to Rwanda's highland forests and city experiences.",
    experiences: ["Lake", "Scenic", "Culture"],
    thingsToDo: ["Take a boat trip on the lake", "Walk along the shore", "Explore lakeside towns", "Enjoy views across the water and surrounding hills"],
    suggestedDuration: "2–3 nights", nearbyDestinations: ["kigali", "nyungwe-forest"], bestTime: "Year-round; June–September and December–February are generally drier.",
    imageAlt: "Travellers enjoying a boat excursion on a lake",
  },
  {
    slug: "mount-kilimanjaro", name: "Mount Kilimanjaro", country: "Tanzania", region: "Northern Tanzania", image: images.destinations.amboseli, theme: "mountain",
    shortDescription: "Africa's highest mountain and a landmark of East Africa.",
    description: "Mount Kilimanjaro rises above northern Tanzania in a series of distinct ecological zones. Treks are led by licensed mountain crews and require careful planning and acclimatisation.",
    whyVisit: "Its scale, changing landscapes and established trekking routes make it one of the region's most distinctive mountain journeys.",
    experiences: ["Mountain", "Adventure", "Wildlife"],
    thingsToDo: ["Explore the mountain's lower forest trails", "Plan a guided summit trek", "Visit nearby Moshi and Arusha", "See the mountain from the surrounding plains"],
    suggestedDuration: "7–9 days for a summit trek", nearbyDestinations: ["arusha", "amboseli", "serengeti"], bestTime: "January–March and June–October are generally drier.",
    imageAlt: "Elephants on the savannah beneath a distant mountain",
  },
  {
    slug: "kajiado", name: "Kajiado", region: "Southern Kenya", image: "/images/authentic/safari-elephants.webp", theme: "culture",
    shortDescription: "Open southern landscapes, Maasai heritage and access to Amboseli.",
    description: "Kajiado County stretches across southern Kenya, encompassing Amboseli's wildlife landscapes and communities with deep Maasai heritage.",
    whyVisit: "It brings together wildlife, wide-open scenery and opportunities to learn about local culture through respectful, locally guided visits.",
    experiences: ["Culture", "Safari", "Wildlife"],
    thingsToDo: ["Explore Amboseli National Park", "Enjoy views toward Mount Kilimanjaro", "Arrange a locally guided cultural visit", "Travel through the open southern plains"],
    suggestedDuration: "2–3 nights", nearbyDestinations: ["amboseli", "nairobi", "mount-kilimanjaro"], bestTime: "June–October and January–February.",
    imageAlt: "Elephants crossing open savannah",
  },
  {
    slug: "arusha", name: "Arusha", country: "Tanzania", region: "Northern Tanzania", image: images.landscape, theme: "city",
    shortDescription: "A lively gateway to northern Tanzania's parks and highlands.",
    description: "Arusha is a regional city at the foot of Mount Meru and a common starting point for journeys to northern Tanzania's national parks.",
    whyVisit: "It offers a convenient base for planning safari and mountain journeys, with a busy market and views toward surrounding highlands.",
    experiences: ["Culture", "Safari", "Mountain"],
    thingsToDo: ["Explore the city market and museums", "Visit Arusha National Park", "Take in views of Mount Meru", "Use the city as a starting point for northern Tanzania"],
    suggestedDuration: "1–2 nights", nearbyDestinations: ["mount-kilimanjaro", "serengeti", "ngorongoro-crater"], bestTime: "June–October and January–February are generally drier.",
    imageAlt: "East African landscape beneath a wide sky",
  },
  {
    slug: "kigali", name: "Kigali", country: "Rwanda", region: "Central Rwanda", image: images.culture, theme: "city",
    shortDescription: "A green, welcoming city with thoughtful cultural experiences.",
    description: "Kigali is Rwanda's capital, set across green hills and known for its markets, cafés and museums. Visitors can also explore the Kigali Genocide Memorial with care and respect.",
    whyVisit: "It is a convenient introduction to Rwanda and a place to understand the country's history and contemporary culture.",
    experiences: ["Culture", "City", "Family"],
    thingsToDo: ["Visit the Kigali Genocide Memorial", "Explore local markets and cafés", "See the Inema Arts Center", "Walk the city's hillside neighbourhoods"],
    suggestedDuration: "1–2 nights", nearbyDestinations: ["lake-kivu", "volcanoes-national-park", "nyungwe-forest"], bestTime: "June–September and December–February are generally drier.",
    imageAlt: "Cultural travel experience in East Africa",
  },
  {
    slug: "volcanoes-national-park", name: "Volcanoes National Park", country: "Rwanda", region: "Northwestern Rwanda", image: images.adventure, theme: "mountain",
    shortDescription: "A forested volcanic landscape and home of mountain gorillas.",
    description: "Volcanoes National Park protects a chain of volcanic mountains and high-altitude forest in northwestern Rwanda. Gorilla trekking is strictly permit-controlled and must be booked through authorised channels.",
    whyVisit: "The park's misty forests, volcanic scenery and carefully managed wildlife encounters make it a distinctive Rwanda journey.",
    experiences: ["Wildlife", "Mountain", "Adventure"],
    thingsToDo: ["Arrange gorilla trekking permits in advance", "Take a guided forest walk", "Explore the volcanic foothills", "Learn about local conservation history"],
    suggestedDuration: "2–3 nights", nearbyDestinations: ["kigali", "lake-kivu", "mount-kilimanjaro"], bestTime: "June–September and December–February are generally drier.",
    imageAlt: "Mountain landscape along an East African trail",
  },
  {
    slug: "nyungwe-forest", name: "Nyungwe Forest", country: "Rwanda", region: "Southern Rwanda", image: images.about.localExperience, theme: "mountain",
    shortDescription: "An ancient montane rainforest rich in birdlife and primates.",
    description: "Nyungwe National Park protects a large area of montane rainforest in southwestern Rwanda. Its marked trails and canopy walkway offer ways to experience the forest with local guides.",
    whyVisit: "The forest provides a quieter, nature-focused complement to Rwanda's volcanoes and lakes.",
    experiences: ["Wildlife", "Adventure", "Scenic"],
    thingsToDo: ["Walk the canopy walkway", "Join a guided forest trail", "Look for primates and forest birds", "Visit nearby tea-growing landscapes"],
    suggestedDuration: "2–3 nights", nearbyDestinations: ["lake-kivu", "kigali"], bestTime: "June–September and December–February are generally drier.",
    imageAlt: "A guided nature experience in a forest setting",
  },
];

export const getDestination = (slug: string) => destinations.find((d) => d.slug === slug);
export const themeImage: Record<Theme, string> = {
  city: images.culture, safari: images.safari, mountain: images.adventure, beach: images.beach, culture: images.culture, lake: "/images/authentic/lake-boat-excursion.webp",
};
export const featuredDestinationSlugs = ["maasai-mara", "mount-kenya", "diani", "lamu"];
