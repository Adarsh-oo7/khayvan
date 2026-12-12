"use client";

import { useId, useRef } from "react";

export default function BuyButton({ name }) {
  const dialog = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  return (
    <div>
      <button type="button" aria-label={`Buy ${name}`} aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="rounded-sm bg-[#862f46] px-4 py-2 text-sm font-semibold text-white hover:bg-[#351a24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#862f46]">
        Buy
      </button>
      <dialog ref={dialog} aria-labelledby={titleId} aria-describedby={descriptionId}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-sm rounded-md border border-[#862f46]/20 bg-[#fcf7f0] p-6 text-[#351a24] shadow-xl backdrop:bg-[#351a24]/60">
        <h2 id={titleId} className="font-serif text-2xl">Online ordering is coming soon</h2>
        <p id={descriptionId} className="mt-3 text-sm leading-relaxed">
          Checkout isn’t available yet. You can still explore the collection and enquire from a product page.
        </p>
        <form method="dialog" className="mt-5">
          <button autoFocus type="submit"
            className="rounded-sm border border-[#862f46] px-4 py-2 text-sm font-semibold text-[#862f46] hover:bg-[#f2e8d8]">
            Continue browsing
          </button>
        </form>
      </dialog>
    </div>
  );
}
