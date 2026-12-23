"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  ApiError,
  createLedgerEntryRequest,
  deleteLedgerEntryRequest,
} from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { ledgerEntrySchema, type LedgerFormState } from "@/lib/validation/ledger";
import type { ZodError } from "zod";

async function requireToken(): Promise<string> {
  const [user, token] = await Promise.all([getCurrentUser(), getToken()]);
  if (!user || !token) redirect("/login");
  return token;
}

function getString(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function toFieldErrors(error: ZodError): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "form");
    fieldErrors[field] = [...(fieldErrors[field] ?? []), issue.message];
  }
  return fieldErrors;
}

function revalidateLedgerPages(customerId: string) {
  revalidatePath(`/customers/${customerId}`);
  revalidatePath("/customers");
  revalidatePath("/dashboard");
}

export async function createLedgerEntryAction(
  customerId: string,
  _prevState: LedgerFormState,
  formData: FormData
): Promise<LedgerFormState> {
  const token = await requireToken();

  const parsed = ledgerEntrySchema.safeParse({
    type: getString(formData, "type"),
    amount: Number(getString(formData, "amount")),
    note: getString(formData, "note"),
    entryDate: getString(formData, "entryDate"),
  });

  if (!parsed.success) {
    return { fieldErrors: toFieldErrors(parsed.error) };
  }

  try {
    await createLedgerEntryRequest(token, customerId, {
      type: parsed.data.type,
      amount: parsed.data.amount,
      note: parsed.data.note ? parsed.data.note : null,
      entryDate: parsed.data.entryDate,
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return { error: error.message, fieldErrors: error.fieldErrors };
    }
    return { error: "Something went wrong. Please try again." };
  }

  revalidateLedgerPages(customerId);
  redirect(`/customers/${customerId}`);
}

export async function deleteLedgerEntryAction(
  customerId: string,
  entryId: string
) {
  const token = await requireToken();
  await deleteLedgerEntryRequest(token, entryId);
  revalidateLedgerPages(customerId);
  redirect(`/customers/${customerId}`);
}