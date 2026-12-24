"use client";

import { useActionState } from "react";
import { forgotPasswordAction } from "@/lib/actions/auth";
import type { AuthFormState } from "@/lib/validation/auth";

const initialState: AuthFormState = {};

const inputClass = "bb-input";

export default function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    forgotPasswordAction,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p className="bb-alert-error">
          {state.error}
        </p>
      )}
      {state.success && (
        <p className="bb-alert-success">
          {state.success}
        </p>
      )}

      <div>
        <label htmlFor="email" className="bb-label">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        {state.fieldErrors?.email?.map((message) => (
          <p key={message} className="mt-1.5 text-sm font-medium text-red-600">{message}</p>
        ))}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bb-btn-primary w-full py-3 text-base"
      >
        {isPending ? "Pathano hocche..." : "Reset link pathan"}
      </button>
    </form>
  );
}
