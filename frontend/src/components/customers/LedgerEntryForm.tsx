"use client";

import { useActionState, useState } from "react";
import type { Product } from "@/lib/api";
import { formatTaka } from "@/lib/format";
import type { LedgerFormState } from "@/lib/validation/ledger";

const initialState: LedgerFormState = {};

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
    prevState: LedgerFormState,
    formData: FormData
  ) => Promise<LedgerFormState>;
  today: string;
  products?: Product[];
};

export default function LedgerEntryForm({ action, today, products = [] }: Props) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [type, setType] = useState<"Credit" | "Payment">("Credit");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");

  function applyProduct(product: Product | undefined, qtyValue: string) {
    if (!product) return;
    const qty = Number(qtyValue);
    if (!Number.isFinite(qty) || qty <= 0) return;
    setAmount(String(Math.round(product.price * qty * 100) / 100));
    setNote(`${product.name} x ${qty} ${product.unit}`);
  }

  function handleTypeChange(nextType: "Credit" | "Payment") {
    setType(nextType);
    if (nextType === "Payment") {
      setProductId("");
      setQuantity("");
    }
  }

  function handleProductChange(nextProductId: string) {
    setProductId(nextProductId);
    const product = products.find((item) => item.id === nextProductId);
    if (!product) return;
    const qtyValue = quantity || "1";
    if (!quantity) setQuantity("1");
    applyProduct(product, qtyValue);
  }

  function handleQuantityChange(nextQuantity: string) {
    setQuantity(nextQuantity);
    const product = products.find((item) => item.id === productId);
    applyProduct(product, nextQuantity);
  }

  const showPicker = type === "Credit" && products.length > 0;

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p className="bb-alert-error">
          {state.error}
        </p>
      )}

      <div className="grid grid-cols-2 gap-2">
        <label className="cursor-pointer">
          <input
            type="radio"
            name="type"
            value="Credit"
            checked={type === "Credit"}
            onChange={() => handleTypeChange("Credit")}
            className="peer sr-only"
          />
          <span className="block rounded-xl border-[1.5px] border-slate-200 bg-white px-4 py-3 text-center font-bold text-slate-600 transition hover:border-red-300 peer-checked:border-red-500 peer-checked:bg-gradient-to-br peer-checked:from-red-500 peer-checked:to-rose-500 peer-checked:text-white peer-checked:shadow-[0_6px_16px_-6px_rgb(225_29_72/0.6)]">
            Baki dilam
          </span>
        </label>
        <label className="cursor-pointer">
          <input
            type="radio"
            name="type"
            value="Payment"
            checked={type === "Payment"}
            onChange={() => handleTypeChange("Payment")}
            className="peer sr-only"
          />
          <span className="block rounded-xl border-[1.5px] border-slate-200 bg-white px-4 py-3 text-center font-bold text-slate-600 transition hover:border-emerald-300 peer-checked:border-emerald-600 peer-checked:bg-gradient-to-br peer-checked:from-emerald-600 peer-checked:to-teal-600 peer-checked:text-white peer-checked:shadow-[0_6px_16px_-6px_rgb(5_150_105/0.6)]">
            Taka pelam
          </span>
        </label>
      </div>
      <FieldError messages={state.fieldErrors?.type} />

      {showPicker && (
        <div className="grid grid-cols-[1fr_110px] gap-2 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 p-4 ring-1 ring-amber-200/70">
          <div>
            <label htmlFor="product" className="bb-label">
              Product (optional)
            </label>
            <select
              id="product"
              value={productId}
              onChange={(event) => handleProductChange(event.target.value)}
              className={inputClass}
            >
              <option value="">Product chara</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} — {formatTaka(product.price)}/{product.unit}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="quantity" className="bb-label">
              Poriman
            </label>
            <input
              id="quantity"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              placeholder="1"
              value={quantity}
              onChange={(event) => handleQuantityChange(event.target.value)}
              className={inputClass}
            />
          </div>
          <p className="col-span-2 text-xs text-slate-500">
            Product ar poriman dile amount ar note auto boshe jabe — chaile
            pore haate change korte parben.
          </p>
        </div>
      )}

      <div>
        <label htmlFor="amount" className="bb-label">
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
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          className={inputClass}
        />
        <FieldError messages={state.fieldErrors?.amount} />
      </div>

      <div>
        <label htmlFor="note" className="bb-label">
          Note (optional)
        </label>
        <input
          id="note"
          name="note"
          type="text"
          placeholder="Chal 10kg / Cash"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          className={inputClass}
        />
        <FieldError messages={state.fieldErrors?.note} />
      </div>

      <div>
        <label htmlFor="entryDate" className="bb-label">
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
        className="bb-btn-primary w-full py-3 text-base"
      >
        {isPending ? "Save hocche..." : "Entry save korun"}
      </button>
    </form>
  );
}
