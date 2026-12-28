export interface HeroSlide {
  image: string;
  imagePosition?: string;
  imageAlt: string;
  title: string;
  description: string;
  cta: { label: string; href: string };
}

export const heroSlides: HeroSlide[] = [
  { image: "/images/authentic/safari-elephants.webp", imagePosition: "50% 58%", imageAlt: "Elephants and calves crossing a green savannah", title: "Discover the Extraordinary.", description: "Bespoke journeys. Exceptional destinations. Unforgettable experiences.", cta: { label: "Explore Destinations", href: "/destinations" } },
  { image: "/images/authentic/safari-lion.webp", imagePosition: "50% 55%", imageAlt: "Lion walking through open grassland with a safari vehicle nearby", title: "Where Africa Comes Alive.", description: "Experience extraordinary wildlife encounters across Africa's most iconic landscapes.", cta: { label: "Discover Our Safaris", href: "/experiences/safari" } },
  { image: "/images/optimized/hero-beach.webp", imagePosition: "50% 50%", imageAlt: "Indian Ocean beach escape", title: "Escape to a World of Serenity.", description: "Discover pristine coastlines, private retreats and the beauty of the Indian Ocean.", cta: { label: "Explore Beach Escapes", href: "/experiences/beach" } },
  { image: "/images/optimized/hero-romance.webp", imagePosition: "50% 50%", imageAlt: "Romantic coastal escape", title: "Moments Made for Two.", description: "Celebrate love through thoughtfully curated romantic escapes and intimate experiences.", cta: { label: "Discover Baecations", href: "/experiences/baecations" } },
  { image: "/images/optimized/hero-tailor.webp", imagePosition: "50% 50%", imageAlt: "Tailored African safari journey", title: "Your Journey. Your Story.", description: "Every detail thoughtfully crafted around the way you want to travel.", cta: { label: "Plan Your Journey", href: "/plan-your-trip" } },
];
