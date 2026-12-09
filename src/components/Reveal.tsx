"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/**
 * Marks its element with data-in="true" the first time it scrolls into view.
 * The visual transition lives in the caller's CSS, so content is fully visible
 * without JavaScript and reduced-motion users get the end state instantly.
 */
export default function Reveal({
  as: Tag = "div",
  className,
  children,
  threshold = 0.2,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  threshold?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <Tag ref={ref} className={className} data-reveal="" data-in={shown}>
      {children}
    </Tag>
  );
}
