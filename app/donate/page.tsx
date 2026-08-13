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
import { ORG } from "@/lib/site-data";
import { submitForm } from "@/lib/submit-form";

export default function DonatePage() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);

  if (submitted) {
    return (
      <FormShell
        eyebrow="CEE Donor Partner Signup"
        title="Thank you for fuelling the system"
        subtitle="Your partnership helps us empower the people."
      >
        <p className="text-forest/70">
          We've recorded your donor / partner details. A confirmation email
          is on its way, and our team will follow up with secure payment
          details and, if requested, your Section 18A tax certificate.
        </p>
      </FormShell>
    );
  }

  return (
    <>
      <FormShell
        eyebrow="Fuel the system, empower the people"
        title="CEE Donor Partner Signup"
        subtitle="Support LTBL in building warehouses, establishing community systems and structures, training facilities, and compliance frameworks."
      >
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setError(false);
            setPending(true);
            const result = await submitForm("donate", e.currentTarget);
            setPending(false);
            if (result.ok) {
              setSubmitted(true);
            } else {
              setError(true);
            }
          }}
        >
          <Fieldset legend="Donor Details">
            <TextField id="donor-name" label="Donor name / organisation name" required />
            <TextField id="email" label="Email address" type="email" required />
          </Fieldset>

          <Fieldset legend="How would you like to support the Commonism Economy?">
            <RadioGroup
              name="support-type"
              label="Select an option"
              required
              options={[
                "Once-off financial donation to fund warehouse setup and bulk buying",
                "Monthly financial pledge to sustain operational training programmes",
                "Corporate Enterprise Development (ED) spend into local supply chains",
                "Pro-bono professional services (legal, agricultural mentoring, auditing)",
              ]}
            />
          </Fieldset>

          <Fieldset legend="Tax Certificate">
            <RadioGroup
              name="section-18a"
              label="Do you require a Section 18A tax certificate for your donation?"
              required
              options={["Yes", "No"]}
            />
          </Fieldset>

          <SubmitButton label="Proceed to secure payment" pending={pending} />
          {error && <FormErrorNote />}
          <p className="text-xs text-forest/50 mt-3">
            You'll be able to pay by fast EFT on the next step. Prefer a
            direct transfer? Use {ORG.bankName}, account name &ldquo;{ORG.bankAccountName}&rdquo;,
            account no. {ORG.bankAccountNumber}, branch {ORG.bankBranch}.
          </p>
        </form>
      </FormShell>
    </>
  );
}