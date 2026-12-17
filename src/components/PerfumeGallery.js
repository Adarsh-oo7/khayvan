"use client";

import { useState } from "react";

export default function PerfumeGallery({ name, images }) {
  const [selected, setSelected] = useState(0);
  const current = images[selected];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <figure>
        <a href={current.src} target="_blank" rel="noreferrer"
          aria-label={`Open full-size photo: ${name}, ${current.label}`}
          className="block overflow-hidden rounded-md border border-[#862f46]/15 bg-white">
          <img src={current.src} alt={`${name}: ${current.label}`}
            className="aspect-square w-full object-contain" decoding="async" />
        </a>
        <figcaption className="mt-3 text-sm text-[#351a24]/75" aria-live="polite">
          {selected + 1} of {images.length} · {current.label}
        </figcaption>
      </figure>
      <div role="group" aria-label="Choose a product photo"
        className="grid grid-cols-3 content-start gap-2 sm:grid-cols-6 sm:gap-3 lg:grid-cols-3">
        {images.map((image, index) => (
          <button type="button" key={image.src} aria-pressed={index === selected}
            onClick={() => setSelected(index)} aria-label={`View photo ${index + 1}: ${image.label}`}
            className={`overflow-hidden rounded-md border bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#862f46] ${index === selected ? "border-[#862f46] ring-1 ring-[#862f46]" : "border-[#862f46]/20"}`}>
            <img src={image.thumb} alt="" decoding="async" className="aspect-square w-full object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
}
