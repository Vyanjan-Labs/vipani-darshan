/**
 * Typed access to public env vars — no `process.env.*` scattered in components.
 */
export function getPublicApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
}
