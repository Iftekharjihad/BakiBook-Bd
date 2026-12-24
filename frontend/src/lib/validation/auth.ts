import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Name kompokkhe 2 character hote hobe."),
  shopName: z.string().trim().min(2, "Shop name kompokkhe 2 character hote hobe."),
  email: z.email("Valid email din."),
  password: z
    .string()
    .min(8, "Password kompokkhe 8 character hote hobe.")
    .regex(/[A-Za-z]/, "Password-e kompokkhe ekta letter thakte hobe.")
    .regex(/[0-9]/, "Password-e kompokkhe ekta number thakte hobe."),
});

export const loginSchema = z.object({
  email: z.email("Valid email din."),
  password: z.string().min(1, "Password din."),
});

export type AuthFormState = {
  error?: string;
  success?: string;
  fieldErrors?: Record<string, string[]>;
};
export const forgotPasswordSchema = z.object({
  email: z.email("Valid email din."),
});

export const resetPasswordSchema = z.object({
  email: z.email("Valid email din."),
  token: z.string().trim().min(1, "Reset link ta valid na. Notun kore link nin."),
  newPassword: z
    .string()
    .min(8, "Password kompokkhe 8 character hote hobe.")
    .regex(/[A-Za-z]/, "Password-e kompokkhe ekta letter thakte hobe.")
    .regex(/[0-9]/, "Password-e kompokkhe ekta number thakte hobe."),
});
