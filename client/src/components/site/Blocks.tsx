import type { ReactNode } from "react";
import { em } from "@/lib/em";

export function Subhead({ eyebrow, title, lede }: { eyebrow: string; title: string; lede?: string }) {
  return (
    <header className="subhead">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{multiline(title)}</h1>
      {lede && <p className="lede">{lede}</p>}
    </header>
  );
}

export function SectionHead({ eyebrow, title, text, className = "" }: { eyebrow: string; title: string; text?: string; className?: string }) {
  return (
    <div className={`s-head reveal ${className}`.trim()}>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{multiline(title)}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

// Splits on "\n" into <br/> and renders *accents* as <em>.
export function multiline(text: string): ReactNode {
  const lines = text.split("\n");
  return lines.map((line, i) => (
    <span key={i} style={{ display: "contents" }}>
      {em(line)}
      {i < lines.length - 1 && <br />}
    </span>
  ));
}
