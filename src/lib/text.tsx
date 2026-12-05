import type { ReactNode } from "react";

/** Replaces `{years}` in content strings with the computed value. */
export function fillYears(text: string, years: number): string {
  return text.replaceAll("{years}", String(years));
}

/** Turns `**text**` into a highlighted <mark>; everything else stays plain text. */
export function renderHighlights(text: string): ReactNode[] {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, index) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <mark key={index}>{part.slice(2, -2)}</mark>
      ) : (
        part
      ),
    );
}
