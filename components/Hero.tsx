"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_CAROUSEL, resolveImage } from "@/lib/site-data";

const SLIDE_SECONDS = 6;

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (HERO_CAROUSEL.length < 2) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % HERO_CAROUSEL.length);
    }, SLIDE_SECONDS * 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden text-sand">
      <div className="absolute inset-0">
        {HERO_CAROUSEL.map((slide, i) => (
          <div
            key={slide.seed}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out animate-hero-bop ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={resolveImage(slide, 1800, 1200)}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover brightness-125 saturate-[1.15]"
            />
          </div>
        ))}
        {/* Lighter scrim than before — brightened per client feedback */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest/80 via-forest/60 to-forest/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/55 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-24 sm:py-36">
        <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-5">
          Community Economic Development
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] max-w-3xl">
          From consumers to owners of the economy.
        </h1>
        <p className="mt-6 max-w-xl text-sand text-lg">
          Let There Be Light works alongside township, rural, and urban
          communities to reclaim agricultural land and build
          community-owned retail — so profit stays where it's made.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/apply-land"
            className="bg-gold hover:opacity-90 text-forest font-semibold px-6 py-3.5 rounded-full transition-colors"
          >
            Reclaim Agricultural Land
          </Link>
          <Link
            href="/donate"
            className="border border-sand/40 hover:border-gold hover:text-gold font-semibold px-6 py-3.5 rounded-full transition-colors backdrop-blur-sm"
          >
            Donate
          </Link>
        </div>

        {HERO_CAROUSEL.length > 1 && (
          <div className="mt-12 flex gap-2">
            {HERO_CAROUSEL.map((slide, i) => (
              <button
                key={slide.seed}
                onClick={() => setActive(i)}
                aria-label={`Show slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-8 bg-gold" : "w-3 bg-sand/40 hover:bg-sand/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
