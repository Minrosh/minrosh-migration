"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const EASE = [0.22, 1, 0.36, 1];
const MOBILE_QUERY = "(max-width: 768px)";

/**
 * Prefer minimizing motion until the client can prove otherwise.
 * Starting as `true` keeps SSR/hydration styles visible (opacity 1).
 */
function useShouldMinimizeMotion() {
  const reduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined;
    const query = window.matchMedia(MOBILE_QUERY);
    const sync = () => setIsMobile(query.matches);
    sync();
    if (typeof query.addEventListener === "function") {
      query.addEventListener("change", sync);
      return () => query.removeEventListener("change", sync);
    }
    query.addListener(sync);
    return () => query.removeListener(sync);
  }, []);

  return Boolean(reduce || isMobile);
}

/**
 * Optional progressive enhancement only. Always SSR-visible — never opacity:0.
 */
export function MotionReveal({ as: Comp = "div", className = "", delay = 0, y: _y = 22, children }) {
  const shouldReduce = useShouldMinimizeMotion();
  const MotionComp = m[Comp] || m.div;

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <LazyMotion features={domAnimation}>
      <MotionComp
        className={className}
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE, delay }}
      >
        {children}
      </MotionComp>
    </LazyMotion>
  );
}

/** Never hide children — informational content must stay readable without JS. */
export function MotionStagger({ className = "", stagger: _stagger = 0.08, children }) {
  return <div className={className}>{children}</div>;
}

/** Never apply opacity:0 / translateY in SSR or on any viewport. */
export function MotionItem({ className = "", children }) {
  return <div className={className}>{children}</div>;
}
