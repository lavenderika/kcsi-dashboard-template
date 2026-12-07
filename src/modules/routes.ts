import { MODULE_BY_ID, MODULE_REGISTRY, type ModuleId } from "./registry";

/**
 * Flat app routes — single place to import path strings.
 *
 * Usage:
 *   import { ROUTES } from "@/modules";
 *   <Link href={ROUTES.auth.login} />
 *   router.push(ROUTES.apps.invoice.list);
 *
 * Keep in sync with `registry.ts` (menu + enable) and `src/app/**\/page.tsx` (Next.js file routes).
 */

function stripQuery(path: string): string {
  const i = path.indexOf("?");
  return i >= 0 ? path.slice(0, i) : path;
}

function childHref(moduleId: ModuleId, title: string): string {
  const mod = MODULE_BY_ID[moduleId];
  const hit = mod.children?.find((c) => c.title === title);
  return hit ? stripQuery(hit.href) : stripQuery(mod.href);
}

/** Named route map (semantic keys → path strings) */
export const ROUTES = {
  home: {
    dashboard: MODULE_BY_ID.dashboard.href,
    dashboard2: MODULE_BY_ID.dashboard2.href,
  },
  auth: {
    login: "/authentication/login",
    register: "/authentication/register",
    root: "/authentication",
  },
  apps: {
    contacts: MODULE_BY_ID.contacts.href,
    blog: {
      posts: childHref("blog", "Posts"),
      detail: childHref("blog", "Detail"),
      root: "/apps/blog",
    },
    ecommerce: {
      shop: childHref("ecommerce", "Shop"),
      shop2: childHref("ecommerce", "Shop V2"),
      detail: "/apps/ecommerce/detail",
      detail2: "/apps/ecommerce/detail2",
      list: childHref("ecommerce", "List"),
      checkout: childHref("ecommerce", "Checkout"),
      addProduct: childHref("ecommerce", "Add Product"),
      editProduct: childHref("ecommerce", "Edit Product"),
      root: "/apps/ecommerce",
    },
    chats: MODULE_BY_ID.chats.href,
    users: {
      profile: childHref("users", "Profile"),
      followers: childHref("users", "Followers"),
      friends: childHref("users", "Friends"),
      gallery: childHref("users", "Gallery"),
      root: "/apps/user-profile",
    },
    users2: {
      profile: childHref("users2", "Profile"),
      teams: childHref("users2", "Teams"),
      projects: childHref("users2", "Projects"),
      connections: childHref("users2", "Connections"),
      root: "/apps/user-profile2",
    },
    notes: MODULE_BY_ID.notes.href,
    calendar: MODULE_BY_ID.calendar.href,
    email: MODULE_BY_ID.email.href,
    tickets: MODULE_BY_ID.tickets.href,
    kanban: MODULE_BY_ID.kanban.href,
    invoice: {
      list: childHref("invoice", "List"),
      detail: "/apps/invoice/detail",
      create: childHref("invoice", "Create"),
      edit: "/apps/invoice/edit",
      root: "/apps/invoice",
    },
  },
  pages: {
    casl: MODULE_BY_ID.casl.href,
    pricing: MODULE_BY_ID.pricing.href,
    accountSettings: MODULE_BY_ID["account-settings"].href,
    faq: MODULE_BY_ID.faq.href,
    cards: MODULE_BY_ID["widgets-cards"].href,
    banners: MODULE_BY_ID["widgets-banners"].href,
    charts: MODULE_BY_ID["widgets-charts"].href,
  },
  forms: {
    autocomplete: childHref("form-elements", "Autocomplete"),
    button: childHref("form-elements", "Button"),
    checkbox: childHref("form-elements", "Checkbox"),
    radio: childHref("form-elements", "Radio"),
    dateTime: childHref("form-elements", "Date Time"),
    slider: childHref("form-elements", "Slider"),
    switch: childHref("form-elements", "Switch"),
    layout: MODULE_BY_ID["form-layout"].href,
    horizontal: MODULE_BY_ID["form-horizontal"].href,
    vertical: MODULE_BY_ID["form-vertical"].href,
    custom: MODULE_BY_ID["form-custom"].href,
    wizard: MODULE_BY_ID["form-wizard"].href,
    validation: MODULE_BY_ID["form-validation"].href,
    tiptap: MODULE_BY_ID.tiptap.href,
  },
  tables: {
    basic: MODULE_BY_ID["table-basic"].href,
    collapsible: MODULE_BY_ID["table-collapsible"].href,
    enhanced: MODULE_BY_ID["table-enhanced"].href,
    fixedHeader: MODULE_BY_ID["table-fixed-header"].href,
    pagination: MODULE_BY_ID["table-pagination"].href,
    search: MODULE_BY_ID["table-search"].href,
  },
} as const;

export type AppRoutes = typeof ROUTES;

/** All unique page paths from the module registry (href + children), query stripped */
export const ALL_REGISTRY_PATHS: string[] = Array.from(
  new Set(
    MODULE_REGISTRY.flatMap((mod) => {
      const paths = [stripQuery(mod.href), ...mod.routes.map(stripQuery)];
      if (mod.children) {
        paths.push(...mod.children.map((c) => stripQuery(c.href)));
      }
      return paths;
    }),
  ),
).sort();

/** Primary href for each module id */
export const MODULE_PRIMARY_PATH: Record<ModuleId, string> = Object.fromEntries(
  MODULE_REGISTRY.map((m) => [m.id, stripQuery(m.href)]),
) as Record<ModuleId, string>;

/** Route prefixes used for enable/disable checks */
export const MODULE_ROUTE_PREFIXES: Record<ModuleId, string[]> = Object.fromEntries(
  MODULE_REGISTRY.map((m) => [m.id, m.routes.map(stripQuery)]),
) as Record<ModuleId, string[]>;
