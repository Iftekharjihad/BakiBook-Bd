"use client";

import { deleteLedgerEntryAction } from "@/lib/actions/ledger";

export default function DeleteEntryButton({
  customerId,
  entryId,
}: {
  customerId: string;
  entryId: string;
}) {
  return (
    <form
      action={deleteLedgerEntryAction.bind(null, customerId, entryId)}
      onSubmit={(event) => {
        if (!window.confirm("Ei entry delete korte chan? Balance abar hisab hobe.")) {
          event.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="rounded-lg border border-red-200 px-3 py-1 text-sm font-medium text-red-700 transition hover:bg-red-50"
      >
        Delete
      </button>
    </form>
  );
}