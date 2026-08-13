"use client";

import { useState } from "react";
import {
  FormShell,
  Fieldset,
  TextField,
  RadioGroup,
  CheckboxGroup,
  SubmitButton,
  FormErrorNote,
} from "@/components/form/FormFields";
import { submitForm } from "@/lib/submit-form";

export default function ApplyLandPage() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);

  if (submitted) {
    return (
      <FormShell
        eyebrow="Government Land Bidding Assistance"
        title="Application received"
        subtitle="Thank you — a member of our land programme team will be in touch."
      >
        <p className="text-forest/70">
          We've recorded your Agricultural Programme Readiness Application.
          Please check your email for a confirmation, and feel free to reach
          out to us directly in the meantime.
        </p>
      </FormShell>
    );
  }

  return (
    <FormShell
      eyebrow="Government Land Bidding Assistance"
      title="Agricultural Programme Readiness Application"
      subtitle="Prepare your community to bid, and commercially operate, agricultural land through the PLAS programme."
    >
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setError(false);
          setPending(true);
          const result = await submitForm("apply-land", e.currentTarget);
          setPending(false);
          if (result.ok) {
            setSubmitted(true);
          } else {
            setError(true);
          }
        }}
      >
        <Fieldset legend="Section 1: Community Entity Profile">
          <p className="text-xs text-forest/50 -mt-2">
            If an entity is not yet formed, provide the details of the leadership appointed by the community.
          </p>
          <TextField id="contact-name" label="Contact person: full name" required />
          <TextField id="whatsapp" label="Cell phone (WhatsApp)" type="tel" required />
          <TextField id="email" label="Email address" type="email" required />
          <RadioGroup
            name="region"
            label="Primary region of operation"
            required
            options={[
              "Gauteng (Sedibeng, West Rand, Vaal, etc.)",
              "KZN (CBD, other)",
              "Eastern Cape",
              "Western Cape",
              "Other",
            ]}
          />
          <RadioGroup
            name="applying-as"
            label="You are applying as a community"
            required
            options={["Existing coop / Communal Property Association", "Informal community group"]}
          />
        </Fieldset>

        <Fieldset legend="Section 2: Current Legal & Bidding Status">
          <RadioGroup
            name="cipc"
            label="Is your cooperative or legal entity officially registered with CIPC?"
            required
            options={["Yes, fully registered", "No, we need LTBL to help us set up a compliant legal structure"]}
          />
          <RadioGroup
            name="land-identified"
            label="Have you identified a specific piece of land or PLAS tender advertised?"
            required
            options={["Yes, we know the land we want", "No, we need LTBL to alert us of available leases or land"]}
          />
        </Fieldset>

        <Fieldset legend="Section 3: Agricultural Scope">
          <CheckboxGroup
            name="farming-type"
            label="What type of farming do you intend to run commercially? (select all that apply)"
            options={[
              "Crop farming (vegetables, grains, maize)",
              "Livestock (poultry, cattle, pigs)",
              "Agro-processing (packaging, milling, oils / sauces, chips)",
            ]}
          />
          <RadioGroup
            name="biggest-barrier"
            label="What is your community's biggest barrier to acquiring land, or winning the bid, right now?"
            required
            options={[
              "We don't understand the government bidding paperwork",
              "We lack a professional, commercial business plan",
              "We lack farming machinery / access to commercial equipment",
              "All the above",
            ]}
          />
        </Fieldset>

        <SubmitButton label="Submit application" pending={pending} />
        {error && <FormErrorNote />}
      </form>
    </FormShell>
  );
}