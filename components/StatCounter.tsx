"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  n?: number;
  prefix?: string;
  suffix?: string;
  text?: string;
  label: string;
};

export default function StatCounter({ n, prefix = "", suffix = "", text, label }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const numeric = typeof n === "number";
  const decimals = numeric && !Number.isInteger(n) ? 1 : 0;

  useEffect(() => {
    if (!numeric) return;
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(n as number);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const dur = 1300;
        let start = 0;
        const step = (ts: number) => {
          if (!start) start = ts;
          const p = Math.min(1, (ts - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(eased * (n as number));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [n, numeric]);

  return (
    <div className="stat" ref={ref}>
      <span className="stat-n">
        {numeric ? (
          <>
            {prefix}
            {value.toFixed(decimals)}
            <span className="u">{suffix}</span>
          </>
        ) : (
          <>{text}</>
        )}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
