import type { Metadata } from "next";
import { ORG } from "@/lib/site-data";
import MapEmbed from "@/components/MapEmbed";
import ContactStrip from "@/components/ContactStrip";
import {
  FormShell,
  TextField,
  TextAreaField,
  SubmitButton,
} from "@/components/form/FormFields";

export const metadata: Metadata = {
  title: "Contact | Let There Be Light",
};

export default function ContactPage() {
  return (
    <>
      <FormShell
        eyebrow="Get In Touch"
        title="We'd love to hear from you"
        subtitle="Questions about land reclamation, Vuka Retail, or partnering with us — reach out and our team will respond."
      >
        <form action={`mailto:${ORG.infoEmail}`} method="post" encType="text/plain">
          <div className="space-y-5">
            <TextField id="name" label="Your name" required />
            <TextField id="email" label="Email address" type="email" required />
            <TextAreaField id="message" label="Message" required />
          </div>
          <SubmitButton label="Send message" />
        </form>
      </FormShell>

      <ContactStrip />

      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
          <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
            Find Us
          </p>
          <h2 className="font-display text-3xl text-forest mb-8">
            {ORG.address}
          </h2>
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
