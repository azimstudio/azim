"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type PortraitSlide = { src: string; alt: string };

const INTERVAL = 6500;

export default function HeroPortrait({
  slides,
  label,
}: {
  slides: PortraitSlide[];
  label: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduced || slides.length < 2) return;
    const id = window.setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, paused, reduced, slides.length]);

  return (
    <figure
      className="hero-portrait"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero-portrait-media">
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={900}
            height={1125}
            sizes="(max-width: 900px) 70vw, 300px"
            priority={i === 0}
            className={i === index ? "is-active" : ""}
            aria-hidden={i !== index}
          />
        ))}
        {slides.length > 1 ? (
          <div className="hero-dots" role="group" aria-label={label}>
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={slide.alt}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        ) : null}
      </div>
      <figcaption>
        <span>CDMX</span>
        <span>2026</span>
      </figcaption>
    </figure>
  );
}
