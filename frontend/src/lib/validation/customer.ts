import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().trim().min(2, "Customer-er naam din.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^01[3-9][0-9]{8}$/, "Valid Bangladeshi mobile number din (01XXXXXXXXX)."),
  address: z.string().trim().max(200).optional(),
  openingDue: z
    .number()
    .min(0, "Opening baki negative hote parbe na.")
    .max(10_000_000, "Opening baki onek beshi hoye geche."),
});

export type CustomerFormState = {
  error?: string;
  fieldErrors?: Record<string, string[]>;
};