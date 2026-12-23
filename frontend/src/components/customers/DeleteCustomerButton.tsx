"use client";

import { deleteCustomerAction } from "@/lib/actions/customers";

export default function DeleteCustomerButton({
  customerId,
  customerName,
}: {
  customerId: string;
  customerName: string;
}) {
  return (
    <form
      action={deleteCustomerAction.bind(null, customerId)}
      onSubmit={(event) => {
        if (!window.confirm(`${customerName}-ke delete korte chan?`)) {
          event.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="rounded-xl border border-red-200 px-4 py-2 font-medium text-red-700 transition hover:bg-red-50"
      >
        Delete
      </button>
    </form>
  );
}