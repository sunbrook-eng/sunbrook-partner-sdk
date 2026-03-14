// Backported to release/2.4 for custom UNA release-character propagation.
export interface EdifactSyntaxChars {
  readonly component: string;
  readonly element: string;
  readonly decimal: string;
  readonly release: string;
  readonly segment: string;
}

export const DEFAULT_EDIFACT_SYNTAX: EdifactSyntaxChars = {
  component: ":",
  element: "+",
  decimal: ".",
  release: "?",
  segment: "'",
};

export function parseUnaHeader(raw: string): { syntax: EdifactSyntaxChars; body: string } {
  if (raw.startsWith("UNA") && raw.length >= 9) {
    return {
      syntax: {
        component: raw.charAt(3),
        element: raw.charAt(4),
        decimal: raw.charAt(5),
        release: raw.charAt(6) === " " ? "" : raw.charAt(6),
        segment: raw.charAt(8),
      },
      body: raw.slice(9),
    };
  }
  return { syntax: DEFAULT_EDIFACT_SYNTAX, body: raw };
}

export function splitEdifactUnescaped(input: string, delimiter: string, release = "?"): string[] {
  const parts: string[] = [];
  let buf = "";
  let escaped = false;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charAt(i);
    if (escaped) {
      buf += release + ch;
      escaped = false;
      continue;
    }
    if (release && ch === release) {
      escaped = true;
      continue;
    }
    if (ch === delimiter) {
      parts.push(buf);
      buf = "";
      continue;
    }
    buf += ch;
  }
  if (escaped) buf += release;
  if (buf.length > 0 || parts.length > 0) parts.push(buf);
  return parts;
}

export function unescapeEdifactValue(raw: string, release = "?"): string {
  if (!release) return raw;
  let out = "";
  let escaped = false;
  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw.charAt(i);
    if (escaped) {
      out += ch;
      escaped = false;
    } else if (ch === release) {
      escaped = true;
    } else {
      out += ch;
    }
  }
  return escaped ? out + release : out;
}

export function scanEdifactSegments(raw: string, syntaxOverride?: EdifactSyntaxChars): string[][][] {
  const parsed = parseUnaHeader(raw);
  const syntax = syntaxOverride ?? parsed.syntax;
  const rawSegments = splitEdifactUnescaped(parsed.body, syntax.segment, syntax.release)
    .map((s) => s.replace(/^[\r\n]+|[\r\n]+$/g, ""))
    .filter(Boolean);
  return rawSegments.map((seg) =>
    splitEdifactUnescaped(seg, syntax.element, syntax.release).map((el) =>
      splitEdifactUnescaped(el, syntax.component, syntax.release).map((c) => unescapeEdifactValue(c, syntax.release)),
    ),
  );
}
