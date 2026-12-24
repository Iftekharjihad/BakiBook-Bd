"use client";

import { deleteStaffAction } from "@/lib/actions/staff";

export default function DeleteStaffButton({
  userId,
  fullName,
}: {
  userId: string;
  fullName: string;
}) {
  return (
    <form
      action={deleteStaffAction.bind(null, userId)}
      onSubmit={(event) => {
        if (
          !window.confirm(
            `${fullName}-ke staff theke bad dite chan? Se ar login korte parbe na.`
          )
        ) {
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
