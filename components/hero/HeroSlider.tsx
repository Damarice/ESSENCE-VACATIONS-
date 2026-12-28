"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlide } from "@/data/hero";

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const slide = slides[index];
  const previous = () => setIndex((current) => (current - 1 + slides.length) % slides.length);
  const next = () => setIndex((current) => (current + 1) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured journeys"
      className="relative h-[78svh] min-h-[560px] max-h-[860px] overflow-hidden bg-navy text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="absolute inset-0">
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.imageAlt}
          fill
          priority={index === 0}
          sizes="100vw"
          quality={82}
          style={{ objectPosition: slide.imagePosition }}
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy/75 via-navy/35 to-navy/10" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy/65 to-transparent" aria-hidden />

      <div className="relative z-10 flex h-full items-end pb-20 md:items-center md:pb-0">
        <div className="luxury-container">
          <div key={index} className="max-w-3xl animate-[fadeIn_.55s_ease-out]">
            <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-gold">The Essence of Extraordinary Travel</p>
            <h1 className="font-heading text-5xl leading-[0.92] sm:text-6xl md:text-7xl lg:text-[5.25rem]">{slide.title}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/90 sm:text-lg">{slide.description}</p>
            <Link href={slide.cta.href} className="luxury-button-gold mt-8">{slide.cta.label}</Link>
          </div>
        </div>
      </div>

      <button type="button" onClick={previous} aria-label="Previous slide" className="absolute left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/60 bg-navy/20 text-white backdrop-blur sm:flex">
        <ChevronLeft className="h-5 w-5" aria-hidden />
      </button>
      <button type="button" onClick={next} aria-label="Next slide" className="absolute right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/60 bg-navy/20 text-white backdrop-blur sm:flex">
        <ChevronRight className="h-5 w-5" aria-hidden />
      </button>
      <div className="absolute bottom-12 left-1/2 z-20 flex -translate-x-1/2 gap-2" role="group" aria-label="Choose slide">
        {slides.map((item, slideIndex) => (
          <button key={item.image} type="button" onClick={() => setIndex(slideIndex)} aria-label={`Go to slide ${slideIndex + 1}: ${item.title}`} aria-current={slideIndex === index} className="h-11 w-11 p-3">
            <span className={`block h-[2px] w-full ${slideIndex === index ? "bg-gold" : "bg-white/55"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
