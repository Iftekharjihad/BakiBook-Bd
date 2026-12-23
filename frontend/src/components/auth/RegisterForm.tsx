"use client";

import { useActionState } from "react";
import { registerAction } from "@/lib/actions/auth";
import type { AuthFormState } from "@/lib/validation/auth";

const initialState: AuthFormState = {};

const inputClass =
  "w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages) return null;
  return (
    <>
      {messages.map((message) => (
        <p key={message} className="mt-1 text-sm text-red-600">{message}</p>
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
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div>
        <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-gray-700">
          Apnar naam
        </label>
        <input id="fullName" name="fullName" type="text" required autoComplete="name" className={inputClass} />
        <FieldError messages={state.fieldErrors?.fullName} />
      </div>

      <div>
        <label htmlFor="shopName" className="mb-1 block text-sm font-medium text-gray-700">
          Dokaner naam
        </label>
        <input id="shopName" name="shopName" type="text" required autoComplete="organization" className={inputClass} />
        <FieldError messages={state.fieldErrors?.shopName} />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        <FieldError messages={state.fieldErrors?.email} />
      </div>

      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">
          Password
        </label>
        <input id="password" name="password" type="password" required autoComplete="new-password" className={inputClass} />
        <p className="mt-1 text-xs text-gray-500">
          Kompokkhe 8 character, ekta letter ar ekta number.
        </p>
        <FieldError messages={state.fieldErrors?.password} />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-xl bg-green-700 px-4 py-3 font-semibold text-white transition hover:bg-green-800 disabled:opacity-60"
      >
        {isPending ? "Account toiri hocche..." : "Account khulun"}
      </button>
    </form>
  );
}