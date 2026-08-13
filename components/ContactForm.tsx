"use client";

import { useState } from "react";
import {
  TextField,
  TextAreaField,
  SubmitButton,
  FormErrorNote,
} from "@/components/form/FormFields";
import { submitForm } from "@/lib/submit-form";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);

  if (submitted) {
    return (
      <p className="text-forest/70">
        Thanks — your message has been sent. We'll get back to you as soon
        as we can.
      </p>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setError(false);
        setPending(true);
        const result = await submitForm("contact", e.currentTarget);
        setPending(false);
        if (result.ok) {
          setSubmitted(true);
        } else {
          setError(true);
        }
      }}
    >
      <div className="space-y-5">
        <TextField id="name" label="Your name" required />
        <TextField id="email" label="Email address" type="email" required />
        <TextAreaField id="message" label="Message" required />
      </div>
      <SubmitButton label="Send message" pending={pending} />
      {error && <FormErrorNote />}
    </form>
  );
}