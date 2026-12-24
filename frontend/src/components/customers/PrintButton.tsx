"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="bb-btn-primary px-5 py-3 print:hidden"
    >
      Statement print korun
    </button>
  );
}