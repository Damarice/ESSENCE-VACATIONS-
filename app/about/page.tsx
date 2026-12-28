import { PageHero } from "@/components/hero/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/ui/CtaBand";
import { images } from "@/data/images";
import { buildMeta } from "@/lib/seo";
export const metadata = buildMeta({ title: "About The Essence Vacations", description: "Meet The Essence Vacations, a founder-led travel company creating thoughtful journeys across Kenya and selected East African destinations.", path: "/about", image: images.about.ourStory });
const blocks = [
  { t: "Our Story", img: images.about.ourStory, p: ["The Essence Vacations is a founder-led travel company. Every journey begins with a personal touch and a commitment to understanding each client's interests, details and priorities.", "We create considered itineraries across Kenya and selected East African destinations, bringing wildlife, landscapes, cultural experiences and stays together around the traveller."] },
  { t: "Our Approach", img: images.about.localExperience, p: ["We begin with a conversation about interests, dates, pace and the people travelling together.", "We then shape a proposal, explain what is included and refine the plans with the client. Accommodation and activities are confirmed before booking, subject to availability."] },
  { t: "Responsible Travel", img: images.about.responsibleTravel, p: ["We believe thoughtful travel should respect wildlife, cultural traditions and the people who call a place home.", "When a community visit or conservation experience is requested, we discuss its format and expectations with the traveller before confirming arrangements."] },
];
export default function Page() {
  return (
    <>
      <PageHero title="About The Essence Vacations" eyebrow="Our Story" image={images.about.ourStory} label="About" description="Beyond the Safari: Discover the Essence of Kenya, Guided by Those Who Call It Home." />
      <section className="mx-auto max-w-7xl space-y-24 px-5 py-20 md:px-8 md:py-28">
        {blocks.map((b, i) => (
          <div key={b.t} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <Reveal className={i % 2 ? "md:order-2" : ""}><div className="relative aspect-[4/3] overflow-hidden bg-sand/40"><SmartImage src={b.img} alt={b.t} label={b.t} sizes="(min-width:768px) 50vw, 100vw" /></div></Reveal>
            <Reveal delay={0.1}><h2 className="text-4xl text-forest md:text-5xl">{b.t}</h2><div className="mt-5 space-y-4 text-xl leading-relaxed text-charcoal/80">{b.p.map((x) => <p key={x}>{x}</p>)}</div></Reveal>
          </div>
        ))}
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-safari">What guides us</p>
          <h2 className="mt-3 text-4xl text-navy md:text-5xl">One Vision. A Passion for Travel. A Commitment to Meaningful Experiences.</h2>
          <p className="mt-5 text-xl leading-relaxed text-charcoal/80">Personal attention, considered details and experiences chosen to matter to the people taking the journey.</p>
        </Reveal>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl text-navy md:text-5xl">Why East Africa</h2>
          <p className="mt-5 text-xl leading-relaxed text-charcoal/80">From Kenya&apos;s savannah, highlands and Indian Ocean coast to selected journeys in Tanzania and Rwanda, East Africa offers varied landscapes, wildlife and cultural experiences to explore at a thoughtful pace.</p>
        </Reveal>
      </section>
      <CtaBand />
    </>
  );
}
