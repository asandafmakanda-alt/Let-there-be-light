"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TEAM, IMAGES, resolveImage, type ImageSlot } from "@/lib/site-data";

// Compact homepage version — photos, names, and roles only. Full bios live
// on the About page (#team) so this stays a quick, scannable teaser.
export default function TeamPreview() {
  const [viewing, setViewing] = useState<{ avatar: ImageSlot; name: string } | null>(null);

  return (
    <section className="relative bg-forest text-sand">
      <div className="absolute inset-0 opacity-[0.08]">
        <Image
          src={resolveImage(IMAGES.testimonialsBg, 1800, 900)}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
              Meet the Team
            </p>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight">
              The people behind Let There Be Light
            </h2>
          </div>
          <Link
            href="/about#team"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:opacity-80 transition-opacity shrink-0"
          >
            Read their full bios
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="bg-sand/10 backdrop-blur-sm rounded-2xl p-6 border border-sand/20 flex items-center gap-4"
            >
              <button
                type="button"
                onClick={() => setViewing({ avatar: member.avatar, name: member.name })}
                className="relative h-16 w-16 rounded-full overflow-hidden shrink-0 ring-2 ring-transparent hover:ring-gold transition-all"
                aria-label={`View ${member.name}'s photo full size`}
              >
                <Image
                  src={resolveImage(member.avatar, 200, 200)}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
              <div className="min-w-0">
                <p className="font-semibold text-sand text-sm truncate">{member.name}</p>
                <p className="text-xs text-gold leading-snug">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-view lightbox, WhatsApp-profile-photo style */}
      {viewing && (
        <div
          className="fixed inset-0 z-[100] bg-forest/95 flex flex-col items-center justify-center gap-4 p-6"
          onClick={() => setViewing(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${viewing.name}'s photo`}
        >
          <button
            type="button"
            onClick={() => setViewing(null)}
            className="absolute top-5 right-5 text-sand/80 hover:text-sand"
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
              sizes="420px"
              className="object-cover"
            />
          </div>
          <p className="text-sand font-semibold">{viewing.name}</p>
        </div>
      )}
    </section>
  );
}
