import { randomBytes } from "node:crypto";

export function generateReferenceId(): string {
  const date = new Date()
    .toISOString()
    .slice(0, 10)
    .replaceAll("-", "");

  const identifier = randomBytes(6)
    .toString("hex")
    .toUpperCase();

  return `LND-${date}-${identifier}`;
}