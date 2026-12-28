import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSlider } from "@/components/hero/HeroSlider";
import { TravelMomentsGallery } from "@/components/home/TravelMomentsGallery";
import { TravelSearch } from "@/components/forms/TravelSearch";
import { heroSlides } from "@/data/hero";
import { getDestination } from "@/data/destinations";
import { getExperience } from "@/data/experiences";
import { getItinerary } from "@/data/itineraries";

const featuredDestinationSlugs = ["maasai-mara", "amboseli", "samburu", "diani", "zanzibar", "naivasha", "serengeti", "ngorongoro-crater"];
const experienceSlugs = ["safari", "beach", "lakefront-scenic-getaways", "mountain", "cultural-heritage", "baecations"];
const itinerarySlugs = ["7-days-classic-kenya-luxury-safari", "signature-journey-kenya-heartland", "east-africa-grand-safari", "coastal-escape-to-diani-beach", "great-rift-valley-getaway"];
const destinationCountries: Record<string, string> = {
  "maasai-mara": "Kenya", amboseli: "Kenya", samburu: "Kenya", diani: "Kenya",
  zanzibar: "Tanzania", naivasha: "Kenya", serengeti: "Tanzania", "ngorongoro-crater": "Tanzania",
};
const destinationImages: Record<string, string> = {
  "maasai-mara": "/images/authentic/safari-lion.webp", amboseli: "/images/authentic/safari-elephants.webp",
  samburu: "/images/optimized/samburu.webp", diani: "/images/optimized/diani.webp",
  zanzibar: "/images/optimized/beach.webp", naivasha: "/images/optimized/naivasha.webp",
  serengeti: "/images/optimized/safari.webp", "ngorongoro-crater": "/images/optimized/kenya-landscape.webp",
};
const experienceImages: Record<string, string> = {
  safari: "/images/authentic/safari-lion.webp", beach: "/images/authentic/coastal-group.webp",
  "lakefront-scenic-getaways": "/images/authentic/lake-boat-excursion.webp", mountain: "/images/optimized/mountain-adventure.webp",
  "cultural-heritage": "/images/optimized/cultural-experience.webp", baecations: "/images/optimized/honeymoon.webp",
};
const experienceImageAlts: Record<string, string> = {
  safari: "Lion walking through open grassland with a safari vehicle nearby",
  beach: "Travel group beside the coast",
  "lakefront-scenic-getaways": "A group wearing life jackets aboard a boat on a lake",
};
const itineraryImages: Record<string, string> = {
  "signature-journey-kenya-heartland": "/images/optimized/mara-safari.webp",
  "east-africa-grand-safari": "/images/optimized/safari.webp",
  "coastal-escape-to-diani-beach": "/images/optimized/coast-escape.webp",
  "great-rift-valley-getaway": "/images/optimized/rift-valley.webp",
};
const accommodationCategories = [
  { title: "Luxury Safari Lodges", description: "Elegant safari stays set close to extraordinary wildlife and expansive landscapes.", image: "/images/authentic/safari-evening.webp", alt: "Open-air dinner and campfire at a safari lodge after sunset" },
  { title: "Coastal Luxury Resorts", description: "Beautiful beachfront stays for unhurried days along the Indian Ocean.", image: "/images/optimized/beach-holiday.webp", alt: "Coastal luxury resort and beach" },
  { title: "Lakeside Retreats", description: "Peaceful lakeside accommodation for scenic, restorative escapes.", image: "/images/optimized/naivasha.webp", alt: "Peaceful lakeside retreat setting" },
  { title: "Romantic Getaways", description: "Intimate, beautifully considered retreats for memorable time together.", image: "/images/optimized/honeymoon.webp", alt: "Intimate luxury romantic getaway" },
];

export default function Home() {
  const featuredDestinations = featuredDestinationSlugs.map(getDestination).filter((item): item is NonNullable<typeof item> => !!item);
  const featuredExperiences = experienceSlugs.map(getExperience).filter((item): item is NonNullable<typeof item> => !!item);
  const featuredItineraries = itinerarySlugs.map(getItinerary).filter((item): item is NonNullable<typeof item> => !!item);

  return (
    <>
      <HeroSlider slides={heroSlides} />
      <TravelSearch />

      <section className="luxury-container grid items-center gap-10 py-24 md:grid-cols-2 md:gap-16 md:py-32">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image src="/images/authentic/coastal-group.webp" alt="Travellers enjoying time together beside the coast" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-safari">Welcome to The Essence Vacations</p>
          <h2 className="mt-4 font-heading text-5xl leading-[0.95] text-navy md:text-6xl">More Than a Journey. A Connection to Africa.</h2>
          <p className="mt-7 text-base leading-8 text-charcoal/75">At The Essence Vacations, every journey begins with a personal touch. As a founder-led travel company, we believe in understanding our clients, paying attention to the details and creating experiences that matter.</p>
          <p className="mt-4 text-base leading-8 text-charcoal/75">We shape bespoke journeys through Kenya and selected East African destinations, with thoughtful planning, considered stays and experiences chosen around each traveller.</p>
          <Link href="/about" className="luxury-button-outline mt-8">Learn More</Link>
        </div>
      </section>

      <TravelMomentsGallery />

      <section className="bg-ivory py-16 md:py-24" aria-labelledby="team-introduction-heading">
        <div className="luxury-container grid items-center gap-8 md:grid-cols-[1.05fr_.95fr] md:gap-16">
          <div className="aspect-[4/3] rounded-xl bg-white p-3 sm:p-4">
            <div className="relative h-full w-full overflow-hidden rounded-lg">
              <Image
                src="/images/team/the-essence-team.jpeg"
                alt="Team portrait for The Essence Vacations"
                fill
                sizes="(min-width:768px) 50vw, 100vw"
                loading="lazy"
                className="object-contain object-top"
              />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-safari">Meet the people behind our journeys</p>
            <h2 id="team-introduction-heading" className="mt-3 font-heading text-4xl leading-tight text-navy md:text-5xl">The People Behind The Essence Vacations</h2>
            <p className="mt-4 font-heading text-xl leading-relaxed text-safari md:text-2xl">One Vision. A Passion for Travel. A Commitment to Meaningful Experiences.</p>
            <p className="mt-5 text-sm leading-7 text-charcoal/75 md:text-base">At The Essence Vacations, every journey begins with a personal touch. As a founder-led travel company, we believe in understanding our clients, paying attention to the details and creating experiences that matter.</p>
            <Link href="/about" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:text-safari">
              Learn more about our story <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white md:py-28">
        <div className="luxury-container">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Places that stay with you</p><h2 className="mt-3 font-heading text-5xl md:text-6xl">Featured Destinations</h2></div>
            <Link href="/destinations" className="hidden items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold sm:flex">View all <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDestinations.map((destination) => (
              <Link key={destination.slug} href={`/destinations/${destination.slug}`} className="group overflow-hidden bg-navy">
                <div className="relative aspect-[4/5]">
                  <Image src={destinationImages[destination.slug] ?? destination.image} alt={destination.imageAlt ?? ""} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[0.62rem] uppercase tracking-[0.22em] text-gold">{destinationCountries[destination.slug] ?? destination.region}</p>
                    <h3 className="mt-1 font-heading text-3xl">{destination.name}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/75">{destination.shortDescription}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-container py-20 md:py-28">
        <div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-safari">Travel your way</p><h2 className="mt-3 font-heading text-5xl text-navy md:text-6xl">Experiences to Remember</h2></div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredExperiences.map((experience) => (
            <Link key={experience.slug} href={`/experiences/${experience.slug}`} className="group">
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image src={experienceImages[experience.slug] ?? experience.image} alt={experienceImageAlts[experience.slug] ?? experience.imageAlt ?? ""} fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-navy/15" />
              </div>
              <h3 className="mt-5 font-heading text-3xl text-navy">{experience.name}</h3>
              <p className="mt-2 text-sm leading-7 text-charcoal/70">{experience.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-safari">Explore <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 md:py-24" aria-labelledby="travel-services-heading">
        <div className="luxury-container">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-safari">Personal planning, practical details</p>
            <h2 id="travel-services-heading" className="mt-3 font-heading text-5xl text-navy md:text-6xl">Travel Services, Thoughtfully Arranged</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Safaris & Group Journeys", text: "Private safari planning, with group-joining options discussed around your dates and availability.", href: "/experiences/safari" },
              { title: "Stays & Concierge", text: "Hotel reservations, concierge support, fine dining and optional transfer coordination.", href: "/experiences/luxury-stays-and-concierge" },
              { title: "Romantic Escapes", text: "Baecations, honeymoons and optional celebratory room décor planned in advance.", href: "/experiences/baecations" },
              { title: "Corporate Retreats", text: "Retreat and team-building travel shaped around your group's objectives and preferred setting.", href: "/experiences/corporate-retreats" },
            ].map((service) => (
              <Link key={service.title} href={service.href} className="group border border-navy/10 p-6 transition-colors hover:border-gold">
                <h3 className="font-heading text-2xl text-navy">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-charcoal/75">{service.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy group-hover:text-safari">Explore service <ArrowRight className="h-4 w-4" aria-hidden /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="luxury-container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-safari">The Essence Vacations Difference</p><h2 className="mt-3 font-heading text-5xl text-navy md:text-6xl">The Difference in Every Detail</h2></div>
          <div className="grid gap-px bg-navy/15 sm:grid-cols-3">
            {[
              ["01", "Authentic Craftsmanship", "Bespoke journeys thoughtfully designed around each traveller's interests, preferences and pace."],
              ["02", "Quiet Luxury & Access", "Hand-picked accommodation, secluded retreats and extraordinary experiences away from the crowds."],
              ["03", "Meaningful Connection", "Travel that creates meaningful connections with local communities, cultures and conservation initiatives."],
            ].map(([number, title, text]) => (
              <div key={number} className="bg-ivory p-7"><span className="text-xs tracking-[0.2em] text-safari">{number}</span><h3 className="mt-5 font-heading text-3xl text-navy">{title}</h3><p className="mt-4 text-sm leading-7 text-charcoal/70">{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-container py-20 md:py-28">
        <div className="mb-12"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-safari">Starting points for your story</p><h2 className="mt-3 font-heading text-5xl text-navy md:text-6xl">Featured Itineraries</h2></div>
        <div className="grid gap-6 md:grid-cols-2">
          {featuredItineraries.map((itinerary) => (
            <Link key={itinerary.slug} href={`/itineraries/${itinerary.slug}`} className="group grid overflow-hidden border border-navy/10 bg-white sm:grid-cols-[.85fr_1fr]">
              <div className="relative min-h-64"><Image src={itineraryImages[itinerary.slug] ?? itinerary.image} alt={itinerary.imageAlt ?? ""} fill sizes="(min-width:768px) 25vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-safari">{itinerary.days} Days{itinerary.nights ? ` / ${itinerary.nights} Nights` : ""}</p>
                <h3 className="mt-3 font-heading text-3xl text-navy">{itinerary.title}</h3>
                <p className="mt-4 text-sm leading-7 text-charcoal/70">{itinerary.summary}</p>
                {itinerary.route && <p className="mt-4 text-sm font-medium text-navy">{itinerary.route}</p>}
                {itinerary.startingPrice && <p className="mt-2 text-sm font-semibold text-navy">Starting from {itinerary.startingPrice}</p>}
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy">{itinerary.ctaLabel ?? "View Journey"} <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-[620px]"><Image src="/images/optimized/honeymoon.webp" alt="Intimate romantic getaway" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>
          <div className="flex items-center px-5 py-16 md:px-12 lg:px-16">
            <div className="max-w-xl"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Baecations & intimate getaways</p><h2 className="mt-4 font-heading text-5xl leading-none md:text-6xl">Where Luxury Meets Romance — Exclusively by The Essence Vacations.</h2>
                <p className="mt-6 text-sm leading-7 text-white/75">Sunset boat rides on Lake Naivasha, Crescent Island couples walks, candlelit lakeside dinners, thoughtful accommodation and optional celebratory room décor arranged in advance.</p>
              <div className="mt-7 grid gap-3 text-sm text-white/85 sm:grid-cols-2"><span>1-Night Intimate Getaway</span><span>2-Night Luxury Baecation Experience</span></div>
              <Link href="/plan-your-trip?destination=Naivasha&holiday=Honeymoon" className="luxury-button-gold mt-8">Enquire About a Baecation</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="luxury-container py-20 md:py-28">
        <div className="mb-12"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-safari">Accommodation suggestions</p><h2 className="mt-3 font-heading text-5xl text-navy md:text-6xl">Stay Beautifully</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-charcoal/70">The following are accommodation suggestions for journey consideration, not exclusive partnerships or guaranteed availability.</p></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {accommodationCategories.map((category) => (
            <article key={category.title} className="group overflow-hidden bg-ivory">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={category.image} alt={category.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-3xl leading-none text-navy">{category.title}</h3>
                <p className="mt-3 text-sm leading-6 text-charcoal/70">{category.description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { area: "Naivasha", image: "/images/optimized/naivasha.webp", alt: "Naivasha lake and surrounding landscape", names: ["Osotua Luxury Resort", "Enashipai Resort & Spa", "Lake Naivasha Sopa Lodge", "Lake Naivasha Crescent Camp"] },
            { area: "Maasai Mara", image: "/images/optimized/maasai-mara.webp", alt: "Maasai Mara landscape", names: ["Mara Serena Safari Lodge", "Basecamp Explorer", "Fig Tree Camp", "Sarova Mara Game Camp"] },
            { area: "Amboseli", image: "/images/optimized/amboseli.webp", alt: "Amboseli wildlife landscape", names: ["Oltukai Lodge", "Amboseli Serena Safari Lodge"] },
            { area: "Diani", image: "/images/optimized/diani.webp", alt: "Diani beach coastline", names: ["Baobab Beach Resort & Spa", "Leopard Beach Resort", "Swahili Beach"] },
          ].map((area) => (
            <article key={area.area} className="overflow-hidden border border-navy/10 bg-white">
              <div className="relative aspect-[16/10]">
                <Image src={area.image} alt={area.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-3xl text-navy">{area.area}</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-charcoal/70">
                  {area.names.map((name) => <li key={name}>{name}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-16 text-center text-white md:py-20">
        <Image src="/images/optimized/hero-kenya.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-navy/45" />
        <div className="relative luxury-container"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Begin your journey</p><h2 className="mx-auto mt-4 max-w-4xl font-heading text-5xl leading-none md:text-7xl">Your Next Extraordinary Journey Begins Here.</h2><p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75">Tell us how you want to travel. Our team will help craft an experience that is entirely yours.</p><Link href="/plan-your-trip" className="luxury-button-gold mt-8">Plan Your Journey</Link></div>
      </section>
    </>
  );
}
