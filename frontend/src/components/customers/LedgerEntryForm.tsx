"use client";

import { useActionState } from "react";
import type { LedgerFormState } from "@/lib/validation/ledger";

const initialState: LedgerFormState = {};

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

type Props = {
  action: (
    prevState: LedgerFormState,
    formData: FormData
  ) => Promise<LedgerFormState>;
  today: string;
};

export default function LedgerEntryForm({ action, today }: Props) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div className="grid grid-cols-2 gap-2">
        <label className="cursor-pointer">
          <input
            type="radio"
            name="type"
            value="Credit"
            defaultChecked
            className="peer sr-only"
          />
          <span className="block rounded-xl border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700 transition peer-checked:border-red-600 peer-checked:bg-red-50 peer-checked:text-red-700">
            Baki dilam
          </span>
        </label>
        <label className="cursor-pointer">
          <input type="radio" name="type" value="Payment" className="peer sr-only" />
          <span className="block rounded-xl border border-gray-300 px-4 py-3 text-center font-semibold text-gray-700 transition peer-checked:border-green-600 peer-checked:bg-green-50 peer-checked:text-green-700">
            Taka pelam
          </span>
        </label>
      </div>
      <FieldError messages={state.fieldErrors?.type} />

      <div>
        <label htmlFor="amount" className="mb-1 block text-sm font-medium text-gray-700">
          Amount (৳)
        </label>
        <input
          id="amount"
          name="amount"
          type="number"
          min="0.01"
          step="0.01"
          required
          inputMode="decimal"
          placeholder="500"
          className={inputClass}
        />
        <FieldError messages={state.fieldErrors?.amount} />
      </div>

      <div>
        <label htmlFor="note" className="mb-1 block text-sm font-medium text-gray-700">
          Note (optional)
        </label>
        <input
          id="note"
          name="note"
          type="text"
          placeholder="Chal 10kg / Cash"
          className={inputClass}
        />
        <FieldError messages={state.fieldErrors?.note} />
      </div>

      <div>
        <label htmlFor="entryDate" className="mb-1 block text-sm font-medium text-gray-700">
          Tarikh
        </label>
        <input
          id="entryDate"
          name="entryDate"
          type="date"
          required
          defaultValue={today}
          max={today}
          className={inputClass}
        />
        <FieldError messages={state.fieldErrors?.entryDate} />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-xl bg-green-700 px-4 py-3 font-semibold text-white transition hover:bg-green-800 disabled:opacity-60"
      >
        {isPending ? "Save hocche..." : "Entry save korun"}
      </button>
    </form>
  );
}