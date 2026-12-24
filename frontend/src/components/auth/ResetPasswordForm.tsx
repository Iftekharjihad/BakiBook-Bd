"use client";

import { useActionState } from "react";
import { resetPasswordAction } from "@/lib/actions/auth";
import type { AuthFormState } from "@/lib/validation/auth";

const initialState: AuthFormState = {};

const inputClass = "bb-input";

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages) return null;
  return (
    <>
      {messages.map((message) => (
        <p key={message} className="mt-1.5 text-sm font-medium text-red-600">{message}</p>
      ))}
    </>
  );
}

export default function ResetPasswordForm({
  email,
  token,
}: {
  email: string;
  token: string;
}) {
  const [state, formAction, isPending] = useActionState(
    resetPasswordAction,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p className="bb-alert-error">
          {state.error}
        </p>
      )}

      <input type="hidden" name="email" value={email} />
      <input type="hidden" name="token" value={token} />

      <div>
        <label htmlFor="email" className="bb-label">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          readOnly
          autoComplete="email"
          className={`${inputClass} bg-slate-50 text-slate-500`}
        />
        <FieldError messages={state.fieldErrors?.email} />
        <FieldError messages={state.fieldErrors?.token} />
      </div>

      <div>
        <label htmlFor="newPassword" className="bb-label">
          Notun password
        </label>
        <input
          id="newPassword"
          name="newPassword"
          type="password"
          required
          autoComplete="new-password"
          className={inputClass}
        />
        <p className="mt-1.5 text-xs text-slate-500">
          Kompokkhe 8 character, ekta letter ar ekta number.
        </p>
        <FieldError messages={state.fieldErrors?.newPassword} />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bb-btn-primary w-full py-3 text-base"
      >
        {isPending ? "Save hocche..." : "Notun password set korun"}
      </button>
    </form>
  );
}
