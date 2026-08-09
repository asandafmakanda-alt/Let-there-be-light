"use client";

import { useState } from "react";
import Image from "next/image";
import { IMAGES, resolveImage, type ImageSlot } from "@/lib/site-data";

// NOTE: Replace these with real testimonial quotes supplied by the client
// (see brief §8.4) — the photos are real, the two remaining quotes aren't.
const TESTIMONIALS = [
  {
    quote:
      "The Agricultural Programme has empowered my family to own our business and create jobs in our community.",
    name: "Ntuntu",
    role: "Cooperative member",
    avatar: IMAGES.testimonialAvatars[0],
  },
  {
    quote:
      "[Placeholder — real testimonial to be supplied by the client before launch.]",
    name: "[Name]",
    role: "Vuka Retail owner",
    avatar: IMAGES.testimonialAvatars[1],
  },
  {
    quote:
      "[Placeholder — real testimonial to be supplied by the client before launch.]",
    name: "[Name]",
    role: "Youth incubation graduate",
    avatar: IMAGES.testimonialAvatars[2],
  },
];

export default function Testimonials() {
  const [viewing, setViewing] = useState<{ avatar: ImageSlot; name: string } | null>(null);

  return (
    <section className="relative bg-forest-800 text-white">
      <div className="absolute inset-0 opacity-[0.08]">
        <Image
          src={resolveImage(IMAGES.testimonialsBg, 1800, 900)}
          alt=""
          fill
          sizes="480px"
          className="object-cover"
        />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <div className="max-w-2xl mb-12">
          <p className="uppercase tracking-[0.2em] text-gold-300 text-xs font-semibold mb-4">
            Community Voices
          </p>
          <h2 className="font-display text-3xl sm:text-4xl leading-tight">
            Hear from those whose lives have been transformed
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="bg-forest-700/70 backdrop-blur-sm rounded-2xl p-7 border border-forest-600 flex flex-col justify-between"
            >
              <blockquote className="text-forest-50 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setViewing({ avatar: t.avatar, name: t.name })}
                  className="relative h-14 w-14 rounded-full overflow-hidden shrink-0 ring-2 ring-transparent hover:ring-gold-300 transition-all"
                  aria-label={`View ${t.name}'s photo full size`}
                >
                  <Image
                    src={resolveImage(t.avatar, 200, 200)}
                    alt=""
                    fill
                    sizes="480px"
                    className="object-cover"
                  />
                </button>
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-xs text-forest-200">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Full-view lightbox, WhatsApp-profile-photo style */}
      {viewing && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center gap-4 p-6"
          onClick={() => setViewing(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${viewing.name}'s photo`}
        >
          <button
            type="button"
            onClick={() => setViewing(null)}
            className="absolute top-5 right-5 text-white/80 hover:text-white"
            aria-label="Close"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
          <div className="relative h-[70vw] w-[70vw] max-h-[420px] max-w-[420px] rounded-full overflow-hidden">
            <Image
              src={resolveImage(viewing.avatar, 800, 800)}
              alt={`${viewing.name}'s photo`}
              fill
              sizes="480px"
              className="object-cover"
            />
          </div>
          <p className="text-white font-semibold">{viewing.name}</p>
        </div>
      )}
    </section>
  );
}
