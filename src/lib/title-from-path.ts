export function titleFromPath(segments: string[] = []) {
  if (!segments.length) return "Module";
  const last = segments[segments.length - 1] || "Module";
  return last
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function breadcrumbsFromPath(segments: string[] = []) {
  return segments.map((s) =>
    s.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
  );
}
