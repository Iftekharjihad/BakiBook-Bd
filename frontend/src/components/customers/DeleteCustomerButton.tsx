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
        className="bb-btn-danger"
      >
        Delete
      </button>
    </form>
  );
}