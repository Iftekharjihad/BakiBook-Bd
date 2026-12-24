"use client";

import { deleteProductAction } from "@/lib/actions/products";

export default function DeleteProductButton({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  return (
    <form
      action={deleteProductAction.bind(null, productId)}
      onSubmit={(event) => {
        if (!window.confirm(`${productName} delete korte chan?`)) {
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
