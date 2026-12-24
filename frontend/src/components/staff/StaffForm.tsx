"use client";

import { useActionState } from "react";
import { createStaffAction } from "@/lib/actions/staff";
import type { StaffFormState } from "@/lib/validation/staff";

const initialState: StaffFormState = {};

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

export default function StaffForm() {
  const [state, formAction, isPending] = useActionState(
    createStaffAction,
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
          Staff-er naam
        </label>
        <input id="fullName" name="fullName" type="text" required autoComplete="name" className={inputClass} />
        <FieldError messages={state.fieldErrors?.fullName} />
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
          Kompokkhe 8 character, ekta letter ar ekta number. Staff-ke ei password diye login korte bolun.
        </p>
        <FieldError messages={state.fieldErrors?.password} />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bb-btn-primary w-full py-3 text-base"
      >
        {isPending ? "Add hocche..." : "Staff add korun"}
      </button>
    </form>
  );
}
