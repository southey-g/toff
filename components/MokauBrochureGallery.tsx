"use client";

import { useCallback, useEffect, useState } from "react";

const brochures = [
  {
    src: "/assets/mokau/PHOTO-2026-05-24-02-34-43.jpg",
    alt: "Mokau Coastal Estate — secure your unique coastal section brochure",
    label: "Coastal sections overview",
  },
  {
    src: "/assets/mokau/PHOTO-2026-05-24-05-00-40.jpg",
    alt: "Mokau Coastal Estate — own a piece of paradise pre-sales brochure",
    label: "Pre-sales overview",
  },
  {
    src: "/assets/mokau/PHOTO-2026-06-07-05-53-50.jpg",
    alt: "Mokau Coastal Estate — your piece of the West Coast brochure",
    label: "West Coast lifestyle",
  },
] as const;

export function MokauBrochureGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close]);

  return (
    <>
      <div className="venture-brochure-gallery">
        {brochures.map((brochure, index) => (
          <button
            key={brochure.src}
            type="button"
            className="venture-brochure-item fade-up"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${brochure.label} brochure`}
          >
            <img src={brochure.src} alt={brochure.alt} loading="lazy" />
            <span className="venture-brochure-caption">{brochure.label}</span>
          </button>
        ))}
      </div>
      <p className="venture-brochure-hint fade-up">Click any overview to view full size</p>

      {activeIndex !== null ? (
        <div
          className="venture-brochure-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Brochure preview"
          onClick={close}
        >
          <button
            type="button"
            className="venture-brochure-close"
            onClick={close}
            aria-label="Close brochure preview"
          >
            Close
          </button>
          <img
            src={brochures[activeIndex].src}
            alt={brochures[activeIndex].alt}
            className="venture-brochure-lightbox-image"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  );
}
