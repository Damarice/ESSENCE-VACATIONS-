import Image from "next/image";

const travelMoments = [
  {
    src: "/images/authentic/group-at-stay.webp",
    alt: "A group gathered outside a hotel in a landscaped courtyard",
    className: "col-span-2 row-span-2",
    sizes: "(min-width:1024px) 50vw, 100vw",
  },
  {
    src: "/images/authentic/lake-boat-excursion.webp",
    alt: "A group wearing life jackets aboard a boat on a lake",
    className: "row-span-1",
    sizes: "(min-width:1024px) 25vw, 50vw",
  },
  {
    src: "/images/authentic/coastal-group.webp",
    alt: "A small group sharing a moment beside the turquoise coast",
    className: "row-span-2",
    sizes: "(min-width:1024px) 25vw, 50vw",
  },
  {
    src: "/images/authentic/safari-evening.webp",
    alt: "An open-air dinner and campfire at a safari lodge after sunset",
    className: "row-span-1",
    sizes: "(min-width:1024px) 25vw, 50vw",
  },
  {
    src: "/images/authentic/safari-elephants.webp",
    alt: "Elephants and calves crossing a green savannah",
    className: "col-span-2 row-span-2",
    sizes: "(min-width:1024px) 50vw, 100vw",
  },
];

export function TravelMomentsGallery() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="luxury-container">
        <div className="max-w-3xl">
          <h2 className="font-heading text-4xl leading-[1.05] text-navy sm:text-5xl md:text-6xl">
            Our Travel Moments — That Make Every Journey Special
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-charcoal/70 md:text-base">
            From breathtaking African safaris to romantic escapes and unforgettable group adventures, explore moments captured along the way.
          </p>
        </div>

        <div className="mt-9 grid auto-rows-[8rem] grid-cols-2 gap-3 sm:auto-rows-[7rem] sm:gap-4 md:auto-rows-[7rem] md:grid-cols-4 lg:auto-rows-[9rem] xl:auto-rows-[12rem]">
          {travelMoments.map((moment) => (
            <div key={moment.src} className={`group relative overflow-hidden rounded-xl bg-navy ${moment.className}`}>
              <Image
                src={moment.src}
                alt={moment.alt}
                fill
                sizes={moment.sizes}
                loading="lazy"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          ))}

          <div className="group relative col-span-2 row-span-2 overflow-hidden rounded-xl bg-navy">
            <video
              aria-label="Lion walking across open grassland during a safari drive"
              className="h-full w-full object-cover"
              controls
              playsInline
              preload="none"
              poster="/images/authentic/safari-lion.webp"
            >
              <source src="/videos/authentic-lion-safari.mp4" type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}
