"use client";

import { useState } from "react";
import type { FaqCategory } from "@/lib/site-data";

export default function FaqAccordion({
  categories,
}: {
  categories: FaqCategory[];
}) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-12">
      {categories.map((cat) => (
        <div key={cat.category}>
          <h2 className="font-display text-2xl text-forest mb-5">
            {cat.category}
          </h2>
          <div className="divide-y divide-forest/15 border-y border-forest/15">
            {cat.items.map((item, i) => {
              const id = `${cat.category}-${i}`;
              const isOpen = openId === id;
              return (
                <div key={id}>
                  <button
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-panel`}
                    onClick={() => setOpenId(isOpen ? null : id)}
                  >
                    <span className="font-semibold text-forest">
                      {item.q}
                    </span>
                    <span
                      className={`shrink-0 text-gold transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 4v16M4 12h16" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <div
                    id={`${id}-panel`}
                    role="region"
                    className={`grid transition-all duration-200 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-forest/70 leading-relaxed pr-8">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
