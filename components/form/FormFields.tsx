"use client";

import { ReactNode } from "react";

export function FormShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-20">
        <p className="uppercase tracking-[0.2em] text-gold text-xs font-semibold mb-4">
          {eyebrow}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl text-forest mb-3">
          {title}
        </h1>
        <p className="text-forest/70 mb-10">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}

export function Fieldset({
  legend,
  children,
}: {
  legend: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="border-t border-forest/15 pt-8 mt-8 first:border-t-0 first:pt-0 first:mt-0">
      <legend className="font-display text-xl text-forest mb-5">
        {legend}
      </legend>
      <div className="space-y-5">{children}</div>
    </fieldset>
  );
}

export function TextField({
  id,
  label,
  type = "text",
  required = false,
  placeholder,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-forest mb-1.5">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-forest/15 bg-sand px-4 py-2.5 text-sm text-forest placeholder:text-forest/40 focus:border-gold outline-none"
      />
    </div>
  );
}

export function TextAreaField({
  id,
  label,
  required = false,
}: {
  id: string;
  label: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-forest mb-1.5">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      <textarea
        id={id}
        name={id}
        required={required}
        rows={4}
        className="w-full rounded-lg border border-forest/15 bg-sand px-4 py-2.5 text-sm text-forest focus:border-gold outline-none"
      />
    </div>
  );
}

export function RadioGroup({
  name,
  label,
  options,
  required = false,
}: {
  name: string;
  label: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <span className="block text-sm font-semibold text-forest mb-2">
        {label}
        {required && <span className="text-gold"> *</span>}
      </span>
      <div className="space-y-2">
        {options.map((opt) => (
          <label key={opt} className="flex items-center gap-2.5 text-sm text-forest/80 cursor-pointer">
            <input
              type="radio"
              name={name}
              value={opt}
              required={required}
              className="h-4 w-4 accent-gold"
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

export function CheckboxGroup({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <div>
      <span className="block text-sm font-semibold text-forest mb-2">
        {label}
      </span>
      <div className="space-y-2">
        {options.map((opt) => (
          <label key={opt} className="flex items-center gap-2.5 text-sm text-forest/80 cursor-pointer">
            <input
              type="checkbox"
              name={name}
              value={opt}
              className="h-4 w-4 rounded accent-gold"
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

export function SubmitButton({
  label,
  pending = false,
}: {
  label: string;
  pending?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-4 bg-gold hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed text-forest font-semibold px-7 py-3 rounded-full transition-opacity"
    >
      {pending ? "Submitting…" : label}
    </button>
  );
}

export function FormErrorNote() {
  return (
    <p className="mt-3 text-sm text-forest/80 bg-gold/10 border border-gold/30 rounded-lg px-4 py-3">
      Something went wrong sending this — please try again, or email us
      directly if it keeps happening.
    </p>
  );
}