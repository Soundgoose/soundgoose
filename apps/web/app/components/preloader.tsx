"use client";

import { useEffect, useState } from "react";
import { BrandMark } from "./brand-logo";

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 520);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className={`welcome ${done ? "finish" : ""}`}
      aria-hidden={done ? "true" : undefined}
    >
      <BrandMark size={64} animated priority />
    </div>
  );
}
