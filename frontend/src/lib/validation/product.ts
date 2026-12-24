import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Product-er naam din.")
    .max(100, "Naam 100 character-er beshi hote parbe na."),
  unit: z
    .string()
    .trim()
    .min(1, "Unit din (kg, litre, packet...).")
    .max(20, "Unit 20 character-er beshi hote parbe na."),
  price: z
    .number()
    .positive("Dam 0-er beshi hote hobe.")
    .max(10_000_000, "Dam onek beshi hoye geche."),
});

export type ProductFormState = {
  error?: string;
  fieldErrors?: Record<string, string[]>;
};
