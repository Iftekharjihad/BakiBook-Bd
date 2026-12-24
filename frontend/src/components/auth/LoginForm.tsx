"use client";

import { useActionState } from "react";
import { loginAction } from "@/lib/actions/auth";
import type { AuthFormState } from "@/lib/validation/auth";

const initialState: AuthFormState = {};

const inputClass = "bb-input";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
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
        <label htmlFor="email" className="bb-label">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="apnar@email.com" className={inputClass} />
        {state.fieldErrors?.email?.map((message) => (
          <p key={message} className="mt-1.5 text-sm font-medium text-red-600">{message}</p>
        ))}
      </div>

      <div>
        <label htmlFor="password" className="bb-label">
          Password
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" placeholder="••••••••" className={inputClass} />
        {state.fieldErrors?.password?.map((message) => (
          <p key={message} className="mt-1.5 text-sm font-medium text-red-600">{message}</p>
        ))}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bb-btn-primary w-full py-3 text-base"
      >
        {isPending ? "Login hocche..." : "Login"}
      </button>
    </form>
  );
}