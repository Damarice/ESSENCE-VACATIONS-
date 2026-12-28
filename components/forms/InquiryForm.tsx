"use client";
import { useRef, useState, type FormEvent } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { MessageCircle, Send } from "lucide-react";
import { submitInquiry, type InquiryPayload } from "@/lib/inquiry";
import { whatsappLink, site } from "@/data/site";

const styles = ["Safari", "Beach", "Honeymoon", "Baecation", "Family", "Adventure", "Culture", "Private Tour", "Group Tour"];
const field = "w-full rounded-none border border-charcoal/40 bg-white px-4 py-3 text-lg text-charcoal placeholder:text-charcoal/40 transition-colors hover:border-charcoal/70 focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy";
const label = "mb-1.5 block text-xs uppercase tracking-[0.2em] text-safari";

type Status = "idle" | "sending" | "sent" | "error";

export function InquiryForm({ itinerary, destinations }: { itinerary?: string; destinations?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submittingRef = useRef(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const destinationDefault = searchParams.get("destination") ?? destinations ?? "";
  const dateDefault = searchParams.get("date") ?? "";
  const adultsDefault = searchParams.get("adults");
  const childrenDefault = searchParams.get("children");
  const holidayDefault = searchParams.get("holiday") ?? "";
  const whatsappMessage = itinerary
    ? `Hello, I'm interested in the ${itinerary}. Please help me plan this safari.`
    : undefined;
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const g = (k: string) => String(f.get(k) ?? "").trim();

    if (submittingRef.current) return;
    if (g("website")) {
      setStatus("error");
      setErrorMessage("Unable to submit this enquiry. Please review the form and try again.");
      return;
    }

    const enquiryType = itinerary
      ? "itinerary"
      : pathname === "/contact"
        ? "contact"
        : pathname?.startsWith("/destinations/")
          ? "destination"
          : pathname?.startsWith("/experiences/")
            ? "experience"
            : "travel-planning";
    const context =
      itinerary ??
      (pathname?.startsWith("/destinations/") || pathname?.startsWith("/experiences/")
        ? pathname.split("/").pop()?.replace(/-/g, " ") ?? ""
        : "");

    const payload: InquiryPayload = {
      firstName: g("firstName"), lastName: g("lastName"), email: g("email"), phone: g("phone"),
      adults: Number(g("adults")),
      children: Number(g("children")),
      month: g("month"), duration: g("duration"), styles: f.getAll("styles").map(String), destinations: g("destinations"),
      budget: g("budget"),
      message: g("message"),
      enquiryType,
      context,
      website: g("website"),
    };
    setStatus("sending");
    setErrorMessage("");
    submittingRef.current = true;
    try {
      const result = await submitInquiry(payload);
      if (result.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(result.message);
      }
    } catch {
      setStatus("error");
      setErrorMessage("Unable to send your enquiry right now. Please try again or contact us directly.");
    } finally {
      submittingRef.current = false;
    }
  }

  const fallback = (
    <>Please email <a className="break-all underline" href={`mailto:${site.email}`}>{site.email}</a> or <a className="underline" href={whatsappLink(whatsappMessage)} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.</>
  );

  return (
    <form onSubmit={onSubmit} className="space-y-6" aria-label={itinerary ? `Inquiry for ${itinerary}` : "Plan your trip inquiry form"}>
      {itinerary && <p className="border-l-2 border-gold bg-white px-4 py-3 text-sm text-navy">Enquiry about: <span className="font-semibold">{itinerary}</span></p>}
      <div className="grid gap-6 sm:grid-cols-2">
        <div><label className={label} htmlFor="firstName">First Name</label><input id="firstName" name="firstName" required autoComplete="given-name" className={field} /></div>
        <div><label className={label} htmlFor="lastName">Last Name</label><input id="lastName" name="lastName" required autoComplete="family-name" className={field} /></div>
        <div><label className={label} htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" className={field} /></div>
        <div><label className={label} htmlFor="phone">Phone / WhatsApp</label><input id="phone" name="phone" type="tel" autoComplete="tel" className={field} /></div>
        <div><label className={label} htmlFor="adults">Adults</label><input id="adults" name="adults" type="number" min={1} required defaultValue={adultsDefault ?? "2"} className={field} /></div>
        <div><label className={label} htmlFor="children">Children</label><input id="children" name="children" type="number" min={0} required defaultValue={childrenDefault ?? "0"} className={field} /></div>
        <div><label className={label} htmlFor="month">Travel Date / Month</label><input id="month" name="month" type={dateDefault ? "date" : "text"} defaultValue={dateDefault || ""} placeholder="Preferred travel date or month" className={field} /></div>
        <div><label className={label} htmlFor="duration">Duration</label>
          <select id="duration" name="duration" className={field} defaultValue=""><option value="">Select</option><option>1–3 days</option><option>4–5 days</option><option>6–7 days</option><option>8–10 days</option><option>10+ days</option></select></div>
        <div><label className={label} htmlFor="budget">Budget</label>
          <select id="budget" name="budget" className={field} defaultValue=""><option value="">Select</option><option>Flexible</option><option>Mid-range</option><option>Premium</option><option>Luxury</option></select></div>
      </div>
      <fieldset>
        <legend className={label}>Travel Style</legend>
        <div className="flex flex-wrap gap-3">
          {styles.map((s) => (
            <label key={s} className="cursor-pointer">
              <input type="checkbox" name="styles" value={s} defaultChecked={holidayDefault === s} className="peer sr-only" />
              <span className="block border border-charcoal/40 bg-white px-4 py-2 transition-colors hover:border-charcoal/70 peer-checked:border-safari peer-checked:bg-safari peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-navy">{s}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div><label className={label} htmlFor="destinations">Destinations</label><input id="destinations" name="destinations" defaultValue={destinationDefault} placeholder="e.g. Maasai Mara, Diani" className={field} /></div>
      <div><label className={label} htmlFor="message">Additional requests</label><textarea id="message" name="message" rows={5} className={field} /></div>

      {/* Honeypot (hidden from people) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <button type="submit" disabled={status === "sending"} className="inline-flex items-center justify-center gap-2 bg-gold px-7 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-navy transition-colors hover:bg-navy hover:text-white disabled:cursor-not-allowed disabled:opacity-60">
          <Send className="h-4 w-4" aria-hidden />{status === "sending" ? "Sending…" : "Start Planning"}
        </button>
        <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-navy px-7 py-4 text-sm uppercase tracking-[0.2em] text-navy transition-colors hover:bg-navy hover:text-white">
          <MessageCircle className="h-4 w-4" aria-hidden />WhatsApp Us
        </a>
      </div>

      <div role="status" aria-live="polite">
        {status === "sent" && <p className="border-l-2 border-forest bg-white p-4 text-lg">Thank you, your inquiry has been sent. We&apos;ll be in touch soon.</p>}
        {status === "error" && <p className="border-l-2 border-terracotta bg-white p-4 text-lg text-charcoal/80">{errorMessage} {fallback}</p>}
      </div>
    </form>
  );
}