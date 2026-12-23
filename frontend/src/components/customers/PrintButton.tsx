"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 print:hidden"
    >
      Statement print korun
    </button>
  );
}