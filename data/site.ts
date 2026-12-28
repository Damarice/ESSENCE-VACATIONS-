export const site = {
  name: "The Essence Vacations",
  shortName: "The Essence Vacations",
  legalName: "THE ESSENCE VACATIONS & EVENTS LTD",
  tagline: "Bespoke journeys across Kenya and beyond",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://theessencevacations.com",
  email: "theessencevacations@gmail.com",
  phones: ["0700201800", "0750471111"],
  phone: "0700201800",
  phoneAlt: "0750471111",
  whatsappNumber: "254700201800",
  location: "ACK Plaza, Waiyaki Way, Kenya",
  social: {
    Facebook: "https://www.facebook.com/share/1FmnnU8j6i/",
    Instagram: "https://www.instagram.com/theessencevacations",
    TikTok: "https://www.tiktok.com/@essencevacations",
    LinkedIn: "https://www.linkedin.com/pulse/essence-vacations-events-ltd-the-essence-vacations-events-ltd-vjndf",
  },
} as const;

export const whatsappLink = (text = "Hello, I'd like to plan a journey with The Essence Vacations.") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
