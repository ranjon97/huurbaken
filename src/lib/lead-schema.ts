import { z } from "zod";

/**
 * Shared by the browser form and the API route, so both reject the same input.
 * Issue messages are stable codes; the UI maps them to localized text.
 */
export const propertyTypes = ["home", "building", "mixed", "other"] as const;

const clean = (s: string) => s.replace(/\s+/g, " ").trim();

export const leadSchema = z.object({
  name: z
    .string()
    .transform(clean)
    .pipe(z.string().min(2, "required").max(100, "tooLong")),
  email: z
    .string()
    .transform((s) => s.trim().toLowerCase())
    .pipe(z.string().min(1, "required").max(200, "tooLong").email("email")),
  phone: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .max(30, "phone")
        .refine((v) => v === "" || (/^[+()\d][\d\s().-]*$/.test(v) && v.replace(/\D/g, "").length >= 7 && v.replace(/\D/g, "").length <= 15), "phone"),
    )
    .optional()
    .default(""),
  postcode: z
    .string()
    .transform((s) => s.replace(/\s+/g, "").toUpperCase())
    .pipe(z.string().regex(/^[1-9][0-9]{3}[A-Z]{2}$/, "postcode"))
    .transform((s) => `${s.slice(0, 4)} ${s.slice(4)}`),
  houseNumber: z
    .string()
    .transform(clean)
    .pipe(z.string().regex(/^[0-9]{1,5}(?:[ -]?[A-Za-z0-9]{1,6})?$/, "houseNumber")),
  propertyType: z.enum(propertyTypes).optional().default("home"),
  message: z.string().transform((s) => s.trim()).pipe(z.string().max(1000, "tooLong")).optional().default(""),
  locale: z.enum(["nl", "en"]),
  consent: z.literal(true, { error: "consent" }),
  /** Honeypot: real people never see or fill this field. */
  website: z.string().max(200).optional().default(""),
  /** Epoch ms when the form was rendered; used as a minimum-fill-time signal. */
  startedAt: z.number().int().optional(),
});

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;
export type LeadFieldErrors = Partial<Record<keyof Lead, string>>;

export function fieldErrors(error: z.ZodError): LeadFieldErrors {
  const out: LeadFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof Lead | undefined;
    if (!key || out[key]) continue;
    out[key] = issue.code === "invalid_type" ? "required" : issue.message;
  }
  return out;
}
