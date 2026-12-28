import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { itineraries } from "@/data/itineraries";

export interface NavLink { label: string; href: string }
export interface NavItem extends NavLink { menu?: NavLink[] }

export function getNav(): NavItem[] {
  return [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Destinations", href: "/destinations", menu: destinations.map((d) => ({ label: d.name, href: `/destinations/${d.slug}` })) },
    { label: "Experiences", href: "/experiences", menu: experiences.map((e) => ({ label: e.name, href: `/experiences/${e.slug}` })) },
    { label: "Holiday Packages", href: "/itineraries", menu: itineraries.map((i) => ({ label: i.title, href: `/itineraries/${i.slug}` })) },
    { label: "Baecations", href: "/experiences/baecations" },
    { label: "Contact Us", href: "/contact" },
  ];
}