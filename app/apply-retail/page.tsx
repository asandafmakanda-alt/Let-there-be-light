"use client";

import { useState } from "react";
import {
  FormShell,
  Fieldset,
  TextField,
  RadioGroup,
  SubmitButton,
  FormErrorNote,
} from "@/components/form/FormFields";
import { submitForm } from "@/lib/submit-form";

export default function ApplyRetailPage() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);

  if (submitted) {
    return (
      <FormShell
        eyebrow="Vuka Retail · Commonism Economic Ecosystem"
        title="You're in the queue"
        subtitle="Thank you for applying to join the Vuka Retail network."
      >
        <p className="text-forest/70">
          We've recorded your application to join the Commonism Economic
          Ecosystem. A confirmation email is on its way, and our team will
          follow up on next steps.
        </p>
      </FormShell>
    );
  }

  return (
    <FormShell
      eyebrow="Join the Vuka Retail Commonism Economic Ecosystem (CEE)"
      title="Move from consumer to owner"
      subtitle="Please fill in this form to join our retail commonism network."
    >
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setError(false);
          setPending(true);
          const result = await submitForm("apply-retail", e.currentTarget);
          setPending(false);
          if (result.ok) {
            setSubmitted(true);
          } else {
            setError(true);
          }
        }}
      >
        <Fieldset legend="Section 1: Personal Details">
          <TextField id="id-number" label="ID number" required />
          <TextField id="whatsapp" label="WhatsApp number" type="tel" required />
          <TextField id="email" label="Email address" type="email" required />
          <TextField id="address" label="Residential address" required />
          <RadioGroup
            name="target-location"
            label="Target location for retail"
            required
            options={["KZN CBD", "Gauteng (Township / Urban)", "Other region"]}
          />
        </Fieldset>

        <Fieldset legend="Section 2: Role Selection">
          <p className="text-xs text-forest/50 -mt-2">
            IMW — we recommend household members that can come in and work
            within different roles. Name the people you will bring along
            within this retail household.
          </p>
          <TextField
            id="role-i"
            label="I — providing capital to empower the community or your own household (name and surname)"
          />
          <TextField
            id="role-m"
            label="M — stock control, daily accounting, team leadership, logistics (name)"
          />
          <TextField
            id="role-w"
            label="W — in-store operations, shelf, packing, customer service, cashiers (name)"
          />
        </Fieldset>

        <Fieldset legend="Section 3: Financial Commitment">
          <p className="text-xs text-forest/50 -mt-2">
            To join the retail ecosystem, participants (can be a household)
            must invest a minimum of R3,500 – R5,000 to fund bulk stock and
            warehouse logistics, or bring together 5 community members.
          </p>
          <RadioGroup
            name="financial-commitment"
            label="Are you able to meet the financial commitment?"
            required
            options={[
              "Yes, I can start investing immediately",
              "Yes, I need to pay it via a monthly instalment over a 6-month period",
            ]}
          />
        </Fieldset>

        <Fieldset legend="Section 4: Skills & Compliance">
          <RadioGroup
            name="retail-experience"
            label="Do you have any prior experience in retail, trading, or running a spaza shop?"
            required
            options={["Yes — please specify briefly in a follow-up email", "No, I require full training from LTBL"]}
          />
          <RadioGroup
            name="trading-permits"
            label="Do you hold any valid municipal trading permits or business licenses?"
            required
            options={["Yes", "No, I need LTBL to assist me with municipal compliance"]}
          />
        </Fieldset>

        <SubmitButton label="Submit application" pending={pending} />
        {error && <FormErrorNote />}
      </form>
    </FormShell>
  );
}