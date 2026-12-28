import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { PrivacyPolicyLink } from "./PrivacyPolicy";

const navigation = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Destinations", "/destinations"],
  ["Experiences", "/experiences"],
  ["Holiday Packages", "/itineraries"],
  ["Contact Us", "/contact"],
];

const categories = [
  ["Luxury Safaris", "/experiences/safari"],
  ["Beach Escapes", "/experiences/beach"],
  ["Baecations", "/experiences/baecations"],
  ["Family Holidays", "/experiences/family"],
  ["Mountain Adventures", "/experiences/mountain"],
  ["Corporate Retreats", "/experiences/corporate-retreats"],
  ["Luxury Stays & Concierge", "/experiences/luxury-stays-and-concierge"],
];

export function Footer() {
  return (
    <footer className="bg-ivory text-navy">
      <div className="luxury-container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_.8fr_1fr] lg:gap-10">
        <div>
          <Link href="/" className="inline-flex" aria-label={`${site.name} home`}>
            <Image
              src="/brand/essence-logo-transparent.png"
              alt={`${site.name} logo`}
              width={1131}
              height={553}
              className="h-auto w-[250px]"
            />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-navy/70">
            Bespoke holidays, luxury safaris, intimate escapes and personalised travel experiences shaped around you.
          </p>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 border border-navy px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:bg-navy hover:text-white">
            <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp enquiry
          </a>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-safari">Explore</h2>
          <ul className="mt-5 space-y-3">
            {navigation.map(([label, href]) => (
              <li key={href}><Link href={href} className="text-sm text-navy/75 transition-colors hover:text-safari">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Travel categories">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-safari">Journeys</h2>
          <ul className="mt-5 space-y-3">
            {categories.map(([label, href]) => (
              <li key={href}><Link href={href} className="text-sm text-navy/75 transition-colors hover:text-safari">{label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-safari">Contact</h2>
          <address className="mt-5 space-y-3 text-sm not-italic leading-6 text-navy/75">
            <p>{site.location}</p>
            <p><a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-safari">{site.email}</a></p>
            {site.phones.map((phone) => (
              <p key={phone}><a href={`tel:+254${phone.slice(1)}`} className="transition-colors hover:text-safari">{phone}</a></p>
            ))}
          </address>
          <div className="mt-6 flex gap-3">
            {[
              { label: "Facebook", href: site.social.Facebook, Icon: Facebook },
              { label: "Instagram", href: site.social.Instagram, Icon: Instagram },
              { label: "LinkedIn", href: site.social.LinkedIn, Icon: Linkedin },
            ].map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center border border-navy/25 text-navy/75 transition-colors hover:border-safari hover:text-safari">
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
            <a href={site.social.TikTok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex h-11 w-11 items-center justify-center border border-navy/25 text-xs font-bold text-navy/75 transition-colors hover:border-safari hover:text-safari">TT</a>
          </div>
        </div>
      </div>
      <div className="border-t border-navy/10">
        <div className="luxury-container flex flex-col gap-3 py-5 text-xs text-navy/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <PrivacyPolicyLink className="transition-colors hover:text-safari" />
        </div>
      </div>
    </footer>
  );
}
