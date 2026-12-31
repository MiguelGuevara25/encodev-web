"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

const arrowClass =
  "w-12 h-12 rounded-full border border-white/40 text-white flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange hover:text-brand-ink transition-colors disabled:opacity-40 disabled:pointer-events-none";

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={back ? "rotate-180" : ""}
    >
      <path d="M3 10h14M11 4l6 6-6 6" />
    </svg>
  );
}

export default function ProjectsCarousel({
  heading,
  children,
}: {
  heading: ReactNode;
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      setAtStart(track.scrollLeft < 8);
      setAtEnd(track.scrollLeft + track.clientWidth > track.scrollWidth - 8);
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * (card.clientWidth + gap) });
  };

  return (
    <>
      <div className="px-6 md:px-10">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-end gap-6 mb-10 md:mb-14">
          {heading}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={atStart}
              aria-label="Proyecto anterior"
              className={arrowClass}
            >
              <Arrow back />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              disabled={atEnd}
              aria-label="Proyecto siguiente"
              className={arrowClass}
            >
              <Arrow />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="projects-track flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4"
      >
        {children}
      </ul>
    </>
  );
}
