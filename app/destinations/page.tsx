import { PageHero } from "@/components/hero/PageHero";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { destinationCategories, destinations } from "@/data/destinations";
import { images } from "@/data/images";
import { buildMeta } from "@/lib/seo";
export const metadata = buildMeta({ title: "East Africa Destinations", description: "Explore Kenya and selected East African safari, beach, lake, mountain and cultural destinations.", path: "/destinations", image: images.landscape });
export default function Page() {
  return (
    <>
      <PageHero title="Destinations" eyebrow="Explore East Africa" image={images.landscape} label="East Africa" description="From savannah and mountain trails to lakes, coastal escapes and cultural journeys." />
      <section className="mx-auto max-w-7xl space-y-16 px-5 py-20 md:px-8">
        {destinationCategories.map((category) => {
          const items = category.slugs.map((slug) => destinations.find((d) => d.slug === slug)).filter((d) => d !== undefined);
          return (
            <section key={category.title} aria-labelledby={`category-${category.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              <h2 id={`category-${category.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="mb-6 text-3xl text-navy md:text-4xl">{category.title}</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map((d, i) => <DestinationCard key={d.slug} d={d} delay={(i % 4) * 0.06} />)}</div>
            </section>
          );
        })}
      </section>
      <CtaBand />
    </>
  );
}
