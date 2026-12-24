"use client";

import { useActionState } from "react";
import type { Customer } from "@/lib/api";
import type { CustomerFormState } from "@/lib/validation/customer";

const initialState: CustomerFormState = {};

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

type Props = {
  action: (
    prevState: CustomerFormState,
    formData: FormData
  ) => Promise<CustomerFormState>;
  customer?: Customer;
  submitLabel: string;
};

export default function CustomerForm({ action, customer, submitLabel }: Props) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p className="bb-alert-error">
          {state.error}
        </p>
      )}

      <div>
        <label htmlFor="name" className="bb-label">
          Customer-er naam
        </label>
        <input id="name" name="name" type="text" required defaultValue={customer?.name ?? ""} className={inputClass} />
        <FieldError messages={state.fieldErrors?.name} />
      </div>

      <div>
        <label htmlFor="phone" className="bb-label">
          Mobile number
        </label>
        <input id="phone" name="phone" type="tel" required inputMode="numeric" placeholder="01XXXXXXXXX" defaultValue={customer?.phone ?? ""} className={inputClass} />
        <FieldError messages={state.fieldErrors?.phone} />
      </div>

      <div>
        <label htmlFor="address" className="bb-label">
          Thikana (optional)
        </label>
        <input id="address" name="address" type="text" defaultValue={customer?.address ?? ""} className={inputClass} />
        <FieldError messages={state.fieldErrors?.address} />
      </div>

      <div>
        <label htmlFor="openingDue" className="bb-label">
          Opening baki (৳)
        </label>
        <input id="openingDue" name="openingDue" type="number" min="0" step="0.01" required defaultValue={customer?.openingDue ?? 0} className={inputClass} />
        <p className="mt-1.5 text-xs text-slate-500">
          Age thekei baki thakle ekhane likhun, na thakle 0.
        </p>
        <FieldError messages={state.fieldErrors?.openingDue} />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bb-btn-primary w-full py-3 text-base"
      >
        {isPending ? "Save hocche..." : submitLabel}
      </button>
    </form>
  );
}