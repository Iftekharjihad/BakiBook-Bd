import { z } from "zod";

export const ledgerEntrySchema = z.object({
  type: z.enum(["Credit", "Payment"], {
    message: "Baki na payment, select korun.",
  }),
  amount: z
    .number()
    .positive("Amount 0-er beshi hote hobe.")
    .max(10_000_000, "Amount onek beshi hoye geche."),
  note: z.string().trim().max(200).optional(),
  entryDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Valid date din."),
});

export type LedgerFormState = {
  error?: string;
  fieldErrors?: Record<string, string[]>;
};