function normalizePath(path: string): string {
  const trimmed = path.replace(/\/+$/, "");
  return trimmed || "/";
}

export function redirectToHomeIfNeeded(): void {
  const baseUrl = import.meta.env.BASE_URL;
  const basePath = normalizePath(new URL(baseUrl, "http://local").pathname);
  const currentPath = normalizePath(window.location.pathname);

  const homePaths = new Set([
    basePath,
    normalizePath(`${basePath}/index.html`),
  ]);

  if (homePaths.has(currentPath)) {
    return;
  }

  const homeUrl = new URL(baseUrl, window.location.origin);
  homeUrl.search = window.location.search;
  homeUrl.hash = window.location.hash;

  window.location.replace(homeUrl.toString());
}
