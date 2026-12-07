import { getEnabledModules } from "./access";
import type { ModuleDefinition, ModuleGroup, ModuleId } from "./registry";

export type MenuItem = {
  id?: string;
  navlabel?: boolean;
  subheader?: string;
  title?: string;
  icon?: string;
  href?: string;
  children?: MenuItem[];
  chip?: string;
  chipColor?: string;
  external?: boolean;
  disabled?: boolean;
  subtitle?: string;
};

type GroupBundle = {
  group: ModuleGroup;
  /** Optional parent folder that nests several modules as children */
  folders?: {
    id: string;
    title: string;
    icon: string;
    moduleIds: ModuleId[];
  }[];
  /** Modules rendered as top-level items inside the group */
  flatModuleIds?: ModuleId[];
};

const GROUP_ORDER: ModuleGroup[] = [
  "HOME",
  "APPS",
  "PAGES",
  "FORMS",
  "TABLES",
  "AUTH",
];

const GROUP_LAYOUT: GroupBundle[] = [
  {
    group: "HOME",
    flatModuleIds: ["dashboard", "dashboard2"],
  },
  {
    group: "APPS",
    flatModuleIds: [
      "contacts",
      "blog",
      "ecommerce",
      "chats",
      "users",
      "users2",
      "notes",
      "calendar",
      "email",
      "tickets",
      "kanban",
      "invoice",
    ],
  },
  {
    group: "PAGES",
    folders: [
      {
        id: "pages-folder",
        title: "Pages",
        icon: "folder-with-files-broken",
        moduleIds: ["casl", "pricing", "account-settings", "faq"],
      },
      {
        id: "widgets-folder",
        title: "Widgets",
        icon: "widget-add-line-duotone",
        moduleIds: ["widgets-cards", "widgets-banners", "widgets-charts"],
      },
    ],
  },
  {
    group: "FORMS",
    flatModuleIds: [
      "form-elements",
      "form-layout",
      "form-horizontal",
      "form-vertical",
      "form-custom",
      "form-wizard",
      "form-validation",
      "tiptap",
    ],
  },
  {
    group: "TABLES",
    folders: [
      {
        id: "tables-folder",
        title: "Tables",
        icon: "tablet-line-duotone",
        moduleIds: [
          "table-basic",
          "table-collapsible",
          "table-enhanced",
          "table-fixed-header",
          "table-pagination",
          "table-search",
        ],
      },
    ],
  },
  {
    group: "AUTH",
    // Login / Register shown as separate top-level links when auth is enabled
    flatModuleIds: ["auth"],
  },
];

function toMenuItem(mod: ModuleDefinition): MenuItem {
  if (mod.id === "auth") {
    // Auth expands to Login + Register siblings under AUTH header
    return {
      id: mod.id,
      title: mod.title,
      href: mod.href,
      icon: mod.icon,
      children: mod.children?.map((c) => ({
        id: `${mod.id}:${c.title}`,
        title: c.title,
        href: c.href,
      })),
    };
  }

  return {
    id: mod.id,
    title: mod.title,
    href: mod.href,
    icon: mod.icon,
    chip: mod.chip,
    chipColor: mod.chipColor,
    children: mod.children?.map((c) => ({
      id: `${mod.id}:${c.title}`,
      title: c.title,
      href: c.href,
    })),
  };
}

/**
 * Builds sidebar menu from the module registry, filtered by `enabled.ts`.
 */
export function buildMenuItems(): MenuItem[] {
  const enabled = new Map(getEnabledModules().map((m) => [m.id, m]));
  const items: MenuItem[] = [];

  for (const group of GROUP_ORDER) {
    const layout = GROUP_LAYOUT.find((g) => g.group === group);
    if (!layout) continue;

    const sectionItems: MenuItem[] = [];

    for (const folder of layout.folders ?? []) {
      const children: MenuItem[] = [];
      for (const mid of folder.moduleIds) {
        const mod = enabled.get(mid);
        if (!mod) continue;
        children.push({
          id: mod.id,
          title: mod.title,
          href: mod.href,
        });
      }
      if (children.length === 0) continue;
      sectionItems.push({
        id: folder.id,
        title: folder.title,
        icon: folder.icon,
        href: children[0]?.href,
        children,
      });
    }

    for (const mid of layout.flatModuleIds ?? []) {
      const mod = enabled.get(mid);
      if (!mod) continue;

      if (mod.id === "auth" && mod.children?.length) {
        for (const child of mod.children) {
          sectionItems.push({
            id: `auth:${child.title}`,
            title: child.title,
            href: child.href,
            icon:
              child.title === "Register"
                ? "shield-user-linear"
                : "login-2-broken",
          });
        }
        continue;
      }

      sectionItems.push(toMenuItem(mod));
    }

    if (sectionItems.length === 0) continue;
    items.push({ navlabel: true, subheader: group });
    items.push(...sectionItems);
  }

  return items;
}
