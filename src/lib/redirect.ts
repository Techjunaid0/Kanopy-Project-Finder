const DEFAULT_PATH = "/dashboard";
const BASE = "http://internal.invalid";

/** Only allows paths within this app, so login can't be used as an open redirect. */
export function safeRedirectPath(target: string | undefined): string {
  if (!target?.startsWith("/")) return DEFAULT_PATH;
  try {
    const url = new URL(target, BASE);
    if (url.origin !== BASE || url.pathname.startsWith("//")) return DEFAULT_PATH;
    return url.pathname + url.search;
  } catch {
    return DEFAULT_PATH;
  }
}
