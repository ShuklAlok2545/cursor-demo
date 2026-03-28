/** Trim and cap length for safe display and API payloads */
export function sanitizeText(input: string, maxLen: number): string {
  const t = input.trim().slice(0, maxLen);
  return t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}

export function sanitizeEmail(input: string): string {
  return input.trim().toLowerCase().slice(0, 254);
}
