"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  ApiError,
  createStaffRequest,
  deleteStaffRequest,
} from "@/lib/api";
import { getCurrentUser, getToken } from "@/lib/auth";
import { staffSchema, type StaffFormState } from "@/lib/validation/staff";
import type { ZodError } from "zod";

async function requireOwnerToken(): Promise<string> {
  const [user, token] = await Promise.all([getCurrentUser(), getToken()]);
  if (!user || !token) redirect("/login");
  if (user.role === "Staff") redirect("/dashboard");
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

export async function createStaffAction(
  _prevState: StaffFormState,
  formData: FormData
): Promise<StaffFormState> {
  const token = await requireOwnerToken();

  const parsed = staffSchema.safeParse({
    fullName: getString(formData, "fullName"),
    email: getString(formData, "email"),
    password: getString(formData, "password"),
  });

  if (!parsed.success) {
    return { fieldErrors: toFieldErrors(parsed.error) };
  }

  try {
    await createStaffRequest(token, parsed.data);
  } catch (error) {
    if (error instanceof ApiError) {
      return { error: error.message, fieldErrors: error.fieldErrors };
    }
    return { error: "Something went wrong. Please try again." };
  }

  revalidatePath("/staff");
  redirect("/staff");
}

export async function deleteStaffAction(userId: string) {
  const token = await requireOwnerToken();
  await deleteStaffRequest(token, userId);
  revalidatePath("/staff");
  redirect("/staff");
}
