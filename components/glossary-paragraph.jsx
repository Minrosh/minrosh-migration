"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { buildGlossaryParts } from "../lib/glossary-split-plain";

function GlossaryTerm({ definition, children }) {
  const tipId = useId();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <span className="glossary-term-wrap" ref={wrapRef}>
      <button
        type="button"
        className="glossary-term"
        aria-describedby={open ? tipId : undefined}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={(event) => {
          /* Keyboard focus only — avoid accordion expand auto-opening tooltips over copy. */
          if (event.currentTarget.matches(":focus-visible")) {
            setOpen(true);
          }
        }}
        onBlur={(event) => {
          if (!wrapRef.current?.contains(event.relatedTarget)) {
            setOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setOpen(false);
            event.currentTarget.blur();
          }
        }}
      >
        {children}
      </button>
      {open ? (
        <span id={tipId} role="tooltip" className="glossary-term__tip">
          {definition}
        </span>
      ) : null}
    </span>
  );
}

/**
 * Long-form copy with flat hover/focus/click glossary tooltips (no heavy shadows).
 * Tooltips open only on explicit interaction and dismiss on outside click / Escape.
 * @param {{ text: string, className?: string, as?: keyof JSX.IntrinsicElements }} props
 */
export function GlossaryParagraph({ text, className = "", as: Tag = "p" }) {
  const baseId = useId();
  const parts = useMemo(() => buildGlossaryParts(text), [text]);

  return (
    <Tag className={className}>
      {parts.map((part, index) => {
        if (part.type === "term" && part.definition) {
          return (
            <GlossaryTerm key={`${baseId}-${index}`} definition={part.definition}>
              {part.text}
            </GlossaryTerm>
          );
        }
        return <span key={`${baseId}-t-${index}`}>{part.text}</span>;
      })}
    </Tag>
  );
}
