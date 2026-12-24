"use client";

import { useActionState } from "react";
import { registerAction } from "@/lib/actions/auth";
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

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(
    registerAction,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p className="bb-alert-error">
          {state.error}
        </p>
      )}

      <div>
        <label htmlFor="fullName" className="bb-label">
          Apnar naam
        </label>
        <input id="fullName" name="fullName" type="text" required autoComplete="name" className={inputClass} />
        <FieldError messages={state.fieldErrors?.fullName} />
      </div>

      <div>
        <label htmlFor="shopName" className="bb-label">
          Dokaner naam
        </label>
        <input id="shopName" name="shopName" type="text" required autoComplete="organization" className={inputClass} />
        <FieldError messages={state.fieldErrors?.shopName} />
      </div>

      <div>
        <label htmlFor="email" className="bb-label">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        <FieldError messages={state.fieldErrors?.email} />
      </div>

      <div>
        <label htmlFor="password" className="bb-label">
          Password
        </label>
        <input id="password" name="password" type="password" required autoComplete="new-password" className={inputClass} />
        <p className="mt-1.5 text-xs text-slate-500">
          Kompokkhe 8 character, ekta letter ar ekta number.
        </p>
        <FieldError messages={state.fieldErrors?.password} />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bb-btn-primary w-full py-3 text-base"
      >
        {isPending ? "Account toiri hocche..." : "Account khulun"}
      </button>
    </form>
  );
}