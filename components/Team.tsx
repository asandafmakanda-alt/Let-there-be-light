"use client";

import { useState } from "react";
import Image from "next/image";
import { TEAM, resolveImage, type ImageSlot } from "@/lib/site-data";

export default function Team() {
  const [viewing, setViewing] = useState<{ avatar: ImageSlot; name: string } | null>(null);

  return (
    <section id="team" className="relative bg-forest text-sand">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <div className="max-w-2xl mb-12">
          <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
            Meet the Team
          </p>
          <h2 className="font-display text-3xl sm:text-4xl leading-tight">
            The people behind Let There Be Light
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="bg-sand/10 backdrop-blur-sm rounded-2xl p-7 border border-sand/20 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setViewing({ avatar: member.avatar, name: member.name })}
                className="relative h-20 w-20 rounded-full overflow-hidden shrink-0 ring-2 ring-transparent hover:ring-gold transition-all mb-5"
                aria-label={`View ${member.name}'s photo full size`}
              >
                <Image
                  src={resolveImage(member.avatar, 200, 200)}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
              <p className="font-semibold text-sand">{member.name}</p>
              <p className="text-xs text-gold mb-4">{member.role}</p>
              <p className="text-sm text-sand leading-relaxed">{member.bio}</p>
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
