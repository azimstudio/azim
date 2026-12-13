"use client";

import { useEffect, useState } from "react";

type Props = {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  caret?: boolean;
};

export default function TypeLine({
  text,
  className,
  speed = 28,
  delay = 0,
  caret = false,
}: Props) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduced ? 1 : speed;
    const wait = reduced ? 0 : delay;

    let i = 0;
    let interval: number | undefined;
    const timeout = window.setTimeout(() => {
      setCount(0);
      interval = window.setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length && interval) window.clearInterval(interval);
      }, step);
    }, wait);

    return () => {
      window.clearTimeout(timeout);
      if (interval) window.clearInterval(interval);
    };
  }, [text, speed, delay]);

  const visible = count === null ? text : text.slice(0, count);

  return (
    <span className={`type-line ${className ?? ""}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="type-ghost">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="type-live"
        style={{ visibility: count === null ? "hidden" : "visible" }}
      >
        {visible}
        {caret ? <span className="type-caret">_</span> : null}
      </span>
    </span>
  );
}
