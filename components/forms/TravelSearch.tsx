"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { destinationCategories, destinations } from "@/data/destinations";

export function TravelSearch() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [holiday, setHoliday] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (date) params.set("date", date);
    params.set("adults", adults);
    params.set("children", children);
    if (holiday) params.set("holiday", holiday);
    router.push(`/plan-your-trip${params.toString() ? `?${params}` : ""}`);
  };

  const field = "h-12 w-full border-0 border-b border-navy/20 bg-transparent px-0 text-sm text-navy outline-none focus:border-gold";

  return (
    <section className="relative z-20 -mt-8 px-4 sm:-mt-10">
      <form onSubmit={submit} className="luxury-container grid gap-5 rounded-sm bg-white p-5 shadow-luxury sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_.55fr_.55fr_1fr_auto] lg:items-end lg:p-7">
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/75">Destination
          <select className={field} value={destination} onChange={(e) => setDestination(e.target.value)}>
            <option value="">Where would you like to go?</option>
            {destinationCategories.map((category) => (
              <optgroup key={category.title} label={category.title}>
                {category.slugs.map((slug) => {
                  const item = destinations.find((destinationItem) => destinationItem.slug === slug);
                  return item ? <option key={item.slug} value={item.name}>{item.name}</option> : null;
                })}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/75">Travel date
          <input type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/75">Adults
          <select className={field} value={adults} onChange={(e) => setAdults(e.target.value)}>{[1,2,3,4,5,6,7,8].map((n) => <option key={n}>{n}</option>)}</select>
        </label>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/75">Children
          <select className={field} value={children} onChange={(e) => setChildren(e.target.value)}>{[0,1,2,3,4,5,6].map((n) => <option key={n}>{n}</option>)}</select>
        </label>
        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/75">Holiday type
          <select className={field} value={holiday} onChange={(e) => setHoliday(e.target.value)}>
            <option value="">Select</option><option>Safari</option><option>Beach</option><option>Honeymoon</option><option>Baecation</option><option>Family</option><option>Adventure</option><option>Culture</option><option>Group Tour</option><option>Corporate Retreat</option>
          </select>
        </label>
        <button type="submit" className="luxury-button-gold h-12 whitespace-nowrap">Plan Your Trip</button>
      </form>
    </section>
  );
}
