"use client";

export default function PrintButton() {
  return (
    <button className="btn btn-ghost" type="button" onClick={() => window.print()}>
      Print <span className="arr" aria-hidden="true">⎙</span>
    </button>
  );
}
