"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  ApiError,
  createCustomerRequest,
  deleteCustomerRequest,
  updateCustomerRequest,
  type CustomerInput,
} from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { customerSchema, type CustomerFormState } from "@/lib/validation/customer";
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

function parseCustomerForm(
  formData: FormData
): { data: CustomerInput } | { state: CustomerFormState } {
  const parsed = customerSchema.safeParse({
    name: getString(formData, "name"),
    phone: getString(formData, "phone"),
    address: getString(formData, "address"),
    openingDue: Number(getString(formData, "openingDue") || "0"),
  });

  if (!parsed.success) {
    return { state: { fieldErrors: toFieldErrors(parsed.error) } };
  }

  return {
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      address: parsed.data.address ? parsed.data.address : null,
      openingDue: parsed.data.openingDue,
    },
  };
}

function toFieldErrors(error: ZodError): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "form");
    fieldErrors[field] = [...(fieldErrors[field] ?? []), issue.message];
  }
  return fieldErrors;
}

function toFormState(error: unknown): CustomerFormState {
  if (error instanceof ApiError) {
    return { error: error.message, fieldErrors: error.fieldErrors };
  }
  return { error: "Something went wrong. Please try again." };
}

export async function createCustomerAction(
  _prevState: CustomerFormState,
  formData: FormData
): Promise<CustomerFormState> {
  const token = await requireToken();
  const parsed = parseCustomerForm(formData);
  if ("state" in parsed) return parsed.state;

  try {
    await createCustomerRequest(token, parsed.data);
  } catch (error) {
    return toFormState(error);
  }

  revalidatePath("/customers");
  revalidatePath("/dashboard");
  redirect("/customers");
}

export async function updateCustomerAction(
  id: string,
  _prevState: CustomerFormState,
  formData: FormData
): Promise<CustomerFormState> {
  const token = await requireToken();
  const parsed = parseCustomerForm(formData);
  if ("state" in parsed) return parsed.state;

  try {
    await updateCustomerRequest(token, id, parsed.data);
  } catch (error) {
    return toFormState(error);
  }

  revalidatePath("/customers");
  revalidatePath("/dashboard");
  redirect("/customers");
}

export async function deleteCustomerAction(id: string) {
  const token = await requireToken();
  await deleteCustomerRequest(token, id);
  revalidatePath("/customers");
  revalidatePath("/dashboard");
  redirect("/customers");
}