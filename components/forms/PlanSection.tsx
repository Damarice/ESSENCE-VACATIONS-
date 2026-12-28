import { SectionHeading } from "@/components/ui/SectionHeading";
import { InquiryForm } from "./InquiryForm";
import { Suspense } from "react";

interface PlanSectionProps {
  id?: string;
  title?: string;
  sub?: string;
  eyebrow?: string;
  itinerary?: string;
  destinations?: string;
}

export function PlanSection({
  id = "plan",
  title = "Tell Us About Your Kenya Journey",
  sub = "Share a few details and we'll help shape an itinerary around you.",
  eyebrow = "Plan Your Trip",
  itinerary,
  destinations,
}: PlanSectionProps) {
  return (
    <section id={id} className="scroll-mt-24 bg-sand/30 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} sub={sub} />
        <Suspense fallback={null}><InquiryForm itinerary={itinerary} destinations={destinations} /></Suspense>
      </div>
    </section>
  );
}
