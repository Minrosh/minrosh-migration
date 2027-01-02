"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { buildGlossaryParts } from "../lib/glossary-split-plain";
import { linkifyPlainText } from "../lib/content-linkify";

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

function LinkedText({ text, baseId, startIndex = 0 }) {
  const chunks = useMemo(() => linkifyPlainText(text), [text]);
  return chunks.map((chunk, index) => {
    const key = `${baseId}-l-${startIndex}-${index}`;
    if (chunk.type === "link" && chunk.href) {
      const external = chunk.href.startsWith("http");
      if (external) {
        return (
          <a key={key} href={chunk.href} target="_blank" rel="noreferrer noopener" className="content-inline-link">
            {chunk.text}
          </a>
        );
      }
      return (
        <Link key={key} href={chunk.href} className="content-inline-link">
          {chunk.text}
        </Link>
      );
    }
    return <span key={key}>{chunk.text}</span>;
  });
}

/**
 * Long-form copy with flat hover/focus/click glossary tooltips (no heavy shadows).
 * Also turns official URLs and known internal paths into labelled links.
 * @param {{ text: string, className?: string, as?: keyof JSX.IntrinsicElements }} props
 */
export function GlossaryParagraph({ text, className = "", as: Tag = "p" }) {
  const baseId = useId();
  const parts = useMemo(() => buildGlossaryParts(text), [text]);

  return (
    <Tag className={`content-rich-text ${className}`.trim()}>
      {parts.map((part, index) => {
        if (part.type === "term" && part.definition) {
          return (
            <GlossaryTerm key={`${baseId}-${index}`} definition={part.definition}>
              {part.text}
            </GlossaryTerm>
          );
        }
        return <LinkedText key={`${baseId}-t-${index}`} text={part.text} baseId={baseId} startIndex={index} />;
      })}
    </Tag>
  );
}
