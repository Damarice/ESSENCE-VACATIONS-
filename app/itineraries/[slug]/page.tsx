import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, X } from "lucide-react";
import { PageHero } from "@/components/hero/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/faq/FaqList";
import { PlanSection } from "@/components/forms/PlanSection";
import { ButtonLink } from "@/components/ui/Button";
import { itineraries, getItinerary, type Itinerary } from "@/data/itineraries";
import { getDestination } from "@/data/destinations";
import { getExperience } from "@/data/experiences";
import { faqs } from "@/data/faqs";
import { buildMeta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
type ItineraryPricing = NonNullable<Itinerary["pricing"]>;
export const dynamicParams = false;
export function generateStaticParams() { return itineraries.map((i) => ({ slug: i.slug })); }
export async function generateMetadata({ params }: P) {
  const i = getItinerary((await params).slug);
  if (!i) return {};
  return buildMeta({ title: i.nights ? i.title : `${i.days}-Day ${i.title} Itinerary`, description: i.summary, path: `/itineraries/${i.slug}`, image: i.image });
}

function PricingSection({ pricing }: { pricing: ItineraryPricing }) {
  return (
    <section className="bg-navy py-16 text-white md:py-20">
      <div className="luxury-container">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Seasonal rates</p>
        <h2 className="mt-3 font-heading text-4xl md:text-5xl">Approximate package cost — USD per person sharing</h2>
        <p className="mt-5 max-w-4xl text-sm leading-7 text-white/75">{pricing.explanation}</p>

        <div className="mt-8 hidden overflow-hidden rounded-xl border border-white/15 md:block">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="bg-white/10 text-xs uppercase tracking-[0.12em] text-gold">
              <tr>
                <th scope="col" className="w-[34%] p-4">Travel season</th>
                <th scope="col" className="p-4">4+ guests sharing</th>
                <th scope="col" className="p-4">2 guests sharing</th>
                <th scope="col" className="p-4">Single room supplement</th>
              </tr>
            </thead>
            <tbody>
              {pricing.rates.map((rate) => (
                <tr key={rate.season} className="border-t border-white/15 even:bg-white/[0.04]">
                  <th scope="row" className="p-4 font-medium">{rate.season}</th>
                  <td className="p-4">{rate.fourPlus}</td>
                  <td className="p-4">{rate.twoGuests}</td>
                  <td className="p-4">{rate.singleSupplement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 space-y-4 md:hidden">
          {pricing.rates.map((rate) => (
            <article key={rate.season} className="rounded-xl border border-white/15 bg-white/[0.05] p-5">
              <h3 className="font-heading text-2xl text-gold">{rate.season}</h3>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                <dt className="text-white/70">4+ guests sharing</dt><dd className="text-right font-medium">{rate.fourPlus}</dd>
                <dt className="text-white/70">2 guests sharing</dt><dd className="text-right font-medium">{rate.twoGuests}</dd>
                <dt className="text-white/70">Single room supplement</dt><dd className="text-right font-medium">{rate.singleSupplement}</dd>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-8 space-y-3 text-sm leading-7 text-white/80">
          <p>{pricing.note}</p>
          <p>{pricing.residentsNote}</p>
          <p className="font-semibold text-gold">Prices are indicative and should be reconfirmed before booking.</p>
        </div>
      </div>
    </section>
  );
}

export default async function Page({ params }: P) {
  const i = getItinerary((await params).slug);
  if (!i) notFound();

  const hasPackageDetails = !!(i.highlights && i.inclusions && i.exclusions);
  const enquiryDestinations = i.destinations.map((slug) => getDestination(slug)?.name).filter(Boolean).join(", ");

  return (
    <>
      <PageHero
        full
        title={i.title}
        eyebrow={i.nights ? "A private Kenya safari" : `${i.days} Days`}
        image={i.image}
        imageAlt={i.imageAlt}
        label={i.title}
        description={i.summary}
      >
        {i.startingPrice && <p className="self-center text-sm font-semibold text-white">Starting from {i.startingPrice}</p>}
        <ButtonLink href={i.pricing ? "#enquire" : "/plan-your-trip"} variant="primary" arrow>
          {i.pricing ? "Enquire About This Safari" : "Request Itinerary"}
        </ButtonLink>
      </PageHero>

      {(i.route || i.nights || i.startingPrice) && (
        <section className="bg-white py-12 md:py-16">
          <div className="luxury-container">
            <h2 className="font-heading text-3xl text-navy md:text-4xl">Safari at a glance</h2>
            <dl className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {i.nights && <div className="rounded-lg bg-ivory p-5"><dt className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Duration</dt><dd className="mt-2 text-lg font-medium text-navy">{i.days} Days / {i.nights} Nights</dd></div>}
              {i.route && <div className="rounded-lg bg-ivory p-5"><dt className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Route</dt><dd className="mt-2 text-lg font-medium text-navy">{i.route}</dd></div>}
              {i.startingPrice && <div className="rounded-lg bg-ivory p-5"><dt className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Starting from</dt><dd className="mt-2 text-lg font-medium text-navy">{i.startingPrice}</dd></div>}
            </dl>
          </div>
        </section>
      )}

      {i.gallery && (
        <section className="bg-ivory py-16 md:py-20">
          <div className="luxury-container">
            <div className="mb-8"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Safari moments</p><h2 className="mt-3 font-heading text-4xl text-navy md:text-5xl">A journey through Kenya</h2></div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {i.gallery.map((photo) => (
                <div key={photo.src} className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-navy">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" loading="lazy" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {i.highlights && (
        <section className="bg-white py-16 md:py-20">
          <div className="luxury-container">
            <div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">The experience</p><h2 className="mt-3 font-heading text-4xl text-navy md:text-5xl">Safari highlights</h2></div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {i.highlights.map((highlight) => (
                <article key={highlight.title} className="rounded-xl border border-navy/10 bg-ivory p-6">
                  <h3 className="font-heading text-2xl text-navy">{highlight.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/75">{highlight.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {i.pricing && <PricingSection pricing={i.pricing} />}

      <section className="bg-ivory py-16 md:py-20">
        <div className="luxury-container">
          <SectionHeading eyebrow="Your journey" title="Day-by-day itinerary" sub="A considered route through Kenya's most memorable safari landscapes." />
          <ol className="mt-10 space-y-4">
            {i.plan.map((d, n) => (
              <li key={d.title} className="grid gap-4 rounded-xl border border-navy/10 bg-white p-5 sm:grid-cols-[5.5rem_1fr] sm:gap-8 sm:p-7">
                <span className="pt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Day {String(n + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-heading text-2xl text-navy md:text-3xl">{d.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/75">{d.text}</p>
                  {d.details && <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-charcoal/75">{d.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
                  {d.overnight && <p className="mt-5 rounded-lg bg-ivory px-4 py-3 text-sm text-navy"><span className="font-semibold">Overnight:</span> {d.overnight}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="luxury-container grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl text-navy">Destinations</h2>
            <div className="mt-4 flex flex-wrap gap-3">{i.destinations.map((slug) => { const destination = getDestination(slug); return destination && <Link key={slug} href={`/destinations/${slug}`} className="rounded-full border border-navy/20 px-4 py-2 text-sm text-navy transition-colors hover:border-gold hover:bg-ivory">{destination.name}</Link>; })}</div>
          </div>
          <div>
            <h2 className="font-heading text-3xl text-navy">Experiences</h2>
            <div className="mt-4 flex flex-wrap gap-3">{i.experiences.map((slug) => { const experience = getExperience(slug); return experience && <Link key={slug} href={`/experiences/${slug}`} className="rounded-full border border-navy/20 px-4 py-2 text-sm text-navy transition-colors hover:border-gold hover:bg-ivory">{experience.name}</Link>; })}</div>
          </div>
        </div>
      </section>

      {hasPackageDetails ? (
        <section className="bg-ivory py-16 md:py-20">
          <div className="luxury-container grid gap-6 md:grid-cols-2">
            <article className="rounded-xl bg-white p-6 md:p-8">
              <h2 className="font-heading text-3xl text-navy">Package inclusions</h2>
              <ul className="mt-6 space-y-4">{i.inclusions?.map((item) => <li key={item} className="flex gap-3 text-sm leading-7 text-charcoal/80"><Check className="mt-1 h-5 w-5 shrink-0 text-safari" aria-hidden />{item}</li>)}</ul>
            </article>
            <article className="rounded-xl bg-white p-6 md:p-8">
              <h2 className="font-heading text-3xl text-navy">Package exclusions</h2>
              <ul className="mt-6 space-y-4">{i.exclusions?.map((item) => <li key={item} className="flex gap-3 text-sm leading-7 text-charcoal/80"><X className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden />{item}</li>)}</ul>
            </article>
          </div>
        </section>
      ) : (
        <section className="mx-auto grid max-w-7xl gap-8 px-5 py-20 md:grid-cols-2 md:px-8">
          <div className="border border-dashed border-sand p-8"><h2 className="text-2xl text-forest">Accommodation</h2><p className="mt-2 text-lg text-charcoal/70">Accommodation details to be added. Stays are selected to match your style and budget.</p></div>
          <div className="border border-dashed border-sand p-8"><h2 className="text-2xl text-forest">Transport</h2><p className="mt-2 text-lg text-charcoal/70">Transport details to be added. Road and domestic flight options are confirmed in your proposal.</p></div>
          <div><h2 className="mb-4 text-2xl text-forest">What&apos;s included</h2><ul className="space-y-3">{["Accommodation suited to your style", "Ground transport and transfers as agreed", "Guiding and park or activity access as agreed", "Planning support before and during your trip"].map((item) => <li key={item} className="flex gap-3 text-lg"><Check className="mt-1 h-5 w-5 shrink-0 text-forest" aria-hidden />{item}</li>)}</ul></div>
          <div><h2 className="mb-4 text-2xl text-forest">What&apos;s excluded</h2><ul className="space-y-3">{["International flights", "Visa and entry fees", "Travel insurance", "Personal expenses and optional extras"].map((item) => <li key={item} className="flex gap-3 text-lg"><X className="mt-1 h-5 w-5 shrink-0 text-terracotta" aria-hidden />{item}</li>)}</ul></div>
          <p className="text-charcoal/60 md:col-span-2">Final inclusions are confirmed in your personalised proposal.</p>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-5 pb-20"><SectionHeading eyebrow="FAQ" title="Itinerary Questions" /><FaqList items={faqs.slice(0, 4)} idPrefix="ifaq" /></section>

      {i.pricing ? (
        <PlanSection
          id="enquire"
          eyebrow="Book your safari"
          title="Your Kenya Safari Adventure Begins Here"
          sub="Ready to customise this itinerary around your travel dates, group size and preferred travel style? Speak with our safari specialists and let us create a memorable Kenyan safari experience."
          itinerary={i.title}
          destinations={enquiryDestinations}
        />
      ) : <PlanSection />}
    </>
  );
}
