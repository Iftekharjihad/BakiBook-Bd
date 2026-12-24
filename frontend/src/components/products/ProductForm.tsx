"use client";

import { useActionState } from "react";
import type { Product } from "@/lib/api";
import type { ProductFormState } from "@/lib/validation/product";

const initialState: ProductFormState = {};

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
    prevState: ProductFormState,
    formData: FormData
  ) => Promise<ProductFormState>;
  product?: Product;
  submitLabel: string;
};

export default function ProductForm({ action, product, submitLabel }: Props) {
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
          Product-er naam
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={100}
          placeholder="Chal"
          defaultValue={product?.name ?? ""}
          className={inputClass}
        />
        <FieldError messages={state.fieldErrors?.name} />
      </div>

      <div>
        <label htmlFor="unit" className="bb-label">
          Unit
        </label>
        <input
          id="unit"
          name="unit"
          type="text"
          required
          maxLength={20}
          placeholder="kg / litre / packet / piece"
          defaultValue={product?.unit ?? ""}
          className={inputClass}
        />
        <FieldError messages={state.fieldErrors?.unit} />
      </div>

      <div>
        <label htmlFor="price" className="bb-label">
          Dam (৳ / unit)
        </label>
        <input
          id="price"
          name="price"
          type="number"
          min="0.01"
          step="0.01"
          required
          inputMode="decimal"
          placeholder="70"
          defaultValue={product?.price ?? ""}
          className={inputClass}
        />
        <FieldError messages={state.fieldErrors?.price} />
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
