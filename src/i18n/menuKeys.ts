/** Normalize menu titles into dictionary key segments */
export function slugTitle(title: string) {
  return title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

/**
 * Resolve a translation key for a sidebar menu item.
 * Falls back to null when no stable key can be derived.
 */
export function resolveMenuKey(item: {
  id?: string;
  subheader?: string;
  title?: string;
}): string | null {
  if (item.subheader) return `menu.group.${item.subheader}`;

  const id = item.id;
  if (!id) {
    if (item.title) return `menu.title.${slugTitle(item.title)}`;
    return null;
  }

  if (id.endsWith("-folder")) {
    return `menu.folder.${id.replace(/-folder$/, "")}`;
  }

  if (id.includes(":")) {
    const [mod, ...rest] = id.split(":");
    const childTitle = rest.join(":");
    // users2 children share Profile etc. — map by module prefix
    if (mod === "users" || mod === "users2") {
      return `menu.${mod}.${slugTitle(childTitle)}`;
    }
    if (mod === "blog") return `menu.blog.${slugTitle(childTitle)}`;
    if (mod === "ecommerce") return `menu.ecommerce.${slugTitle(childTitle)}`;
    if (mod === "invoice") return `menu.invoice.${slugTitle(childTitle)}`;
    if (mod === "form-elements") return `menu.form-elements.${slugTitle(childTitle)}`;
    if (mod === "auth") return `menu.auth.${slugTitle(childTitle)}`;
    return `menu.${mod}.${slugTitle(childTitle)}`;
  }

  return `menu.${id}`;
}
