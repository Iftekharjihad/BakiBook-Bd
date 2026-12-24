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
        className="bb-btn-danger bb-btn-danger-sm"
      >
        Delete
      </button>
    </form>
  );
}