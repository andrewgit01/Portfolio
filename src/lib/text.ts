// Placeholders like [ADD YOUR ROLE] are shown in yellow while previewing
// on your computer (npm run dev) and hidden automatically on the live site.
export const SHOW_PLACEHOLDERS = import.meta.env.DEV;

export function strip(text: string): string {
  return text
    .replace(/\[[^\]]+\]/g, "")
    .replace(/\s+([,.:;])/g, "$1")
    .replace(/([,:;])(\s*[,.:;])+/g, "$1")
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s,:;]+|[\s,:;]+$/g, "")
    .trim();
}

export function hasText(text: string): boolean {
  return strip(text).replace(/[.,:;\s]/g, "").length > 0;
}

// Escapes text; highlights or removes placeholders.
export function withPlaceholders(text: string): string {
  const src = SHOW_PLACEHOLDERS ? text : strip(text);
  const escaped = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return SHOW_PLACEHOLDERS
    ? escaped.replace(/\[[^\]]+\]/g, (m) => `<mark class="placeholder">${m}</mark>`)
    : escaped;
}

// Drops paragraphs, rows, tools or whole sections that are only placeholders.
export const keep = (t: string) => SHOW_PLACEHOLDERS || hasText(t);
