"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  ApiError,
  createProductRequest,
  deleteProductRequest,
  updateProductRequest,
  type ProductInput,
} from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { productSchema, type ProductFormState } from "@/lib/validation/product";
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

function parseProductForm(
  formData: FormData
): { data: ProductInput } | { state: ProductFormState } {
  const parsed = productSchema.safeParse({
    name: getString(formData, "name"),
    unit: getString(formData, "unit"),
    price: Number(getString(formData, "price")),
  });

  if (!parsed.success) {
    return { state: { fieldErrors: toFieldErrors(parsed.error) } };
  }

  return { data: parsed.data };
}

function toFormState(error: unknown): ProductFormState {
  if (error instanceof ApiError) {
    return { error: error.message, fieldErrors: error.fieldErrors };
  }
  return { error: "Something went wrong. Please try again." };
}

export async function createProductAction(
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const token = await requireToken();
  const parsed = parseProductForm(formData);
  if ("state" in parsed) return parsed.state;

  try {
    await createProductRequest(token, parsed.data);
  } catch (error) {
    return toFormState(error);
  }

  revalidatePath("/products");
  redirect("/products");
}

export async function updateProductAction(
  id: string,
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const token = await requireToken();
  const parsed = parseProductForm(formData);
  if ("state" in parsed) return parsed.state;

  try {
    await updateProductRequest(token, id, parsed.data);
  } catch (error) {
    return toFormState(error);
  }

  revalidatePath("/products");
  redirect("/products");
}

export async function deleteProductAction(id: string) {
  const token = await requireToken();
  await deleteProductRequest(token, id);
  revalidatePath("/products");
  redirect("/products");
}
