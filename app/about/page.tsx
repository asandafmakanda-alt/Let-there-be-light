import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IMAGES, resolveImage } from "@/lib/site-data";
import Team from "@/components/Team";

export const metadata: Metadata = {
  title: "About | Let There Be Light",
};

const WORKFLOW = [
  {
    phase: "Phase 1",
    title: "Community Mobilization",
    body: "We begin by engaging with community members to establish their needs and goals for economic participation.",
  },
  {
    phase: "Phase 2",
    title: "Training & Development",
    body: "We provide tailored training programmes to empower families to take ownership and manage their businesses effectively.",
  },
  {
    phase: "Phase 3",
    title: "Implementation",
    body: "Together, we work to implement solutions that ensure sustainability and growth for community businesses and agricultural initiatives.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="relative text-sand overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={resolveImage(IMAGES.heroAbout, 1800, 900)}
            alt={IMAGES.heroAbout.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-forest/80" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 py-24 text-center">
          <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
            About Let There Be Light
          </p>
          <h1 className="font-display text-4xl sm:text-5xl leading-tight">
            Our commitment to community ownership
          </h1>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
          <p className="max-w-2xl text-forest/70 mb-10">
            At Let There Be Light, we believe in the power of local ownership
            to drive change and create sustainable futures for communities
            across South Africa.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-forest text-sand p-8">
              <h2 className="font-display text-2xl mb-3">
                Mission: Empower and Engage
              </h2>
              <p className="text-sand leading-relaxed">
                Our mission is to empower communities to reclaim their
                economic rights and gain the tools needed for sustainable
                growth.
              </p>
            </div>
            <div className="rounded-2xl bg-gold text-forest p-8">
              <h2 className="font-display text-2xl mb-3">
                Vision: Ownership and Equity
              </h2>
              <p className="leading-relaxed">
                We envision a society where all individuals have the
                opportunity to own and benefit from the resources they help
                generate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20 grid lg:grid-cols-[1fr,1.1fr] gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden order-2 lg:order-1">
            <Image
              src={resolveImage(IMAGES.workflow, 900, 700)}
              alt={IMAGES.workflow.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
              Our Workflow & Approach
            </p>
            <div className="space-y-8">
              {WORKFLOW.map((step) => (
                <div key={step.phase} className="flex gap-5">
                  <span className="shrink-0 font-display text-2xl text-gold">
                    {step.phase.replace("Phase ", "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-forest mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-forest/70 leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Team />

      {/* CTA */}
      <section className="bg-forest text-sand">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16 text-center">
          <h2 className="font-display text-3xl mb-4">
            Ready to build something owned by your community?
          </h2>
          <p className="text-sand mb-8 max-w-xl mx-auto">
            Whether it's land, retail, or partnership — there's a place for
            you in the Commonism Economy.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/apply-land"
              className="bg-gold hover:opacity-90 text-forest font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              Reclaim Agricultural Land
            </Link>
            <Link
              href="/apply-retail"
              className="border border-sand/40 hover:border-gold hover:text-gold font-semibold px-6 py-3.5 rounded-full transition-colors"
            >
              Join Vuka Retail
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
