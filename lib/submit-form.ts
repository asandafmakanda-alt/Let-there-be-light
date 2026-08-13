// Shared by every form on the site (apply-land, apply-retail, donate,
// contact). Serializes the form's fields — including multi-value
// checkboxes — and posts them to /api/submit-form, which emails the
// submission to the org inbox.

export type FormType = "apply-land" | "apply-retail" | "donate" | "contact";

export async function submitForm(
  formType: FormType,
  form: HTMLFormElement
): Promise<{ ok: boolean }> {
  const formData = new FormData(form);

  // Group into { field: string | string[] } so repeated keys (checkbox
  // groups) survive as arrays instead of overwriting each other.
  const data: Record<string, string | string[]> = {};
  for (const [key, value] of formData.entries()) {
    const v = String(value);
    if (key in data) {
      const existing = data[key];
      data[key] = Array.isArray(existing) ? [...existing, v] : [existing, v];
    } else {
      data[key] = v;
    }
  }

  try {
    const res = await fetch("/api/submit-form", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ formType, data }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}