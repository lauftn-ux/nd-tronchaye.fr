import { Fragment, type ReactNode } from "react";

// Renders "*mot*" segments as <em>. Used for the gold/italic accents in headings,
// so translated strings can carry their own emphasis without JSX in i18n files.
export function em(text: string): ReactNode {
  const parts = text.split(/\*([^*]+)\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>,
  );
}
