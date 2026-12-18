import React from "react";

export interface RichTitleSegment {
  text: string;
  highlight: boolean;
}

/**
 * Escapa HTML bruto antes de qualquer interpolação textual.
 */
export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Converte a primeira expressão curta (1 a 3 palavras) envolvida em *asteriscos*
 * em segmento de destaque, mantendo o restante do título intacto.
 */
export function parseDestaque(raw: string): RichTitleSegment[] {
  const match = /\*([^*\n]+?)\*/.exec(raw);
  if (!match) {
    return [{ text: raw, highlight: false }];
  }

  const highlighted = match[1].trim();
  const wordCount = highlighted ? highlighted.split(/\s+/).length : 0;
  if (!highlighted || wordCount > 3) {
    return [{ text: raw, highlight: false }];
  }

  const before = raw.slice(0, match.index);
  const after = raw.slice(match.index + match[0].length).replace(/\*/g, "");
  const segments: RichTitleSegment[] = [];

  if (before) segments.push({ text: before, highlight: false });
  segments.push({ text: highlighted, highlight: true });
  if (after) segments.push({ text: after, highlight: false });

  return segments;
}

/**
 * Converte *texto* em <span class="destaque">texto</span> com escape HTML seguro.
 */
export function parseDestaqueHtml(raw: string): string {
  return parseDestaque(raw)
    .map((seg) =>
      seg.highlight ? `<span class="destaque">${escapeHtml(seg.text)}</span>` : escapeHtml(seg.text)
    )
    .join("");
}

export function RichTitle({ text }: { text: string }) {
  const segments = parseDestaque(text);
  return (
    <>
      {segments.map((seg, idx) =>
        seg.highlight ? (
          <span key={idx} className="destaque">
            {seg.text}
          </span>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
}
