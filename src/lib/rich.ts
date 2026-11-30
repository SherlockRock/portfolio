const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Escape text, then turn `**bold**` (the resume data's only markup) into <strong>. */
export const rich = (text: string) => escapeHtml(text).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

/** Strip `**` markers for places that need plain text. */
export const plain = (text: string) => text.replace(/\*\*/g, "");
