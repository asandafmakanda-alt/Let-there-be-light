import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import { FAQ_CATEGORIES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "FAQ | Let There Be Light",
};

export default function FaqPage() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20">
        <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
          Support
        </p>
        <h1 className="font-display text-4xl text-forest mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-forest/70 mb-12 max-w-xl">
          Answers about our ideology, land reclamation support, the Vuka
          Retail Programme, and how to get involved.
        </p>
        <FaqAccordion categories={FAQ_CATEGORIES} />
      </div>
    </section>
  );
}
