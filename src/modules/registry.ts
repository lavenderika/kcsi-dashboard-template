import type { ModuleKind } from "@/components/modules/moduleKinds";

export type ModuleGroup =
  | "HOME"
  | "APPS"
  | "PAGES"
  | "FORMS"
  | "TABLES"
  | "AUTH";

export type ModuleId =
  | "dashboard"
  | "dashboard2"
  | "contacts"
  | "blog"
  | "ecommerce"
  | "chats"
  | "users"
  | "users2"
  | "notes"
  | "calendar"
  | "email"
  | "tickets"
  | "kanban"
  | "invoice"
  | "casl"
  | "pricing"
  | "account-settings"
  | "faq"
  | "widgets-cards"
  | "widgets-banners"
  | "widgets-charts"
  | "form-elements"
  | "form-layout"
  | "form-horizontal"
  | "form-vertical"
  | "form-custom"
  | "form-wizard"
  | "form-validation"
  | "tiptap"
  | "table-basic"
  | "table-collapsible"
  | "table-enhanced"
  | "table-fixed-header"
  | "table-pagination"
  | "table-search"
  | "auth";

export type ModuleChild = {
  title: string;
  href: string;
};

export type ModuleDefinition = {
  id: ModuleId;
  group: ModuleGroup;
  title: string;
  description: string;
  /** Primary sidebar href */
  href: string;
  icon?: string;
  chip?: string;
  chipColor?: string;
  children?: ModuleChild[];
  /** Route prefixes owned by this module (used for enable checks) */
  routes: string[];
  /** ModuleKind values rendered by this module */
  kinds: ModuleKind[];
};

/**
 * Full catalog of KCSI Template feature modules.
 * Developers normally only edit `enabled.ts` — not this file.
 */
export const MODULE_REGISTRY: ModuleDefinition[] = [
  // HOME
  {
    id: "dashboard",
    group: "HOME",
    title: "Dashboard1",
    description: "Main ecommerce dashboard",
    href: "/",
    icon: "screencast-2-line-duotone",
    routes: ["/"],
    kinds: ["dashboard"],
  },
  {
    id: "dashboard2",
    group: "HOME",
    title: "Dashboard2",
    description: "Alternate dashboard layout",
    href: "/dashboards/dashboard2",
    icon: "chart-line-duotone",
    routes: ["/dashboards/dashboard2"],
    kinds: ["dashboard"],
  },

  // APPS
  {
    id: "contacts",
    group: "APPS",
    title: "Contacts",
    description: "Contact list and detail panel",
    href: "/apps/contacts",
    icon: "phone-line-duotone",
    chip: "2",
    chipColor: "secondary",
    routes: ["/apps/contacts"],
    kinds: ["contacts"],
  },
  {
    id: "blog",
    group: "APPS",
    title: "Blog",
    description: "Blog posts and detail",
    href: "/apps/blog/post",
    icon: "align-vertical-spacing-line-duotone",
    children: [
      { title: "Posts", href: "/apps/blog/post" },
      { title: "Detail", href: "/apps/blog/detail" },
    ],
    routes: ["/apps/blog"],
    kinds: ["blog"],
  },
  {
    id: "ecommerce",
    group: "APPS",
    title: "Ecommerce",
    description: "Shop, product detail, list, checkout",
    href: "/apps/ecommerce/shop",
    icon: "smart-speaker-minimalistic-line-duotone",
    children: [
      { title: "Shop", href: "/apps/ecommerce/shop" },
      { title: "Shop V2", href: "/apps/ecommerce/shop2" },
      { title: "Detail", href: "/apps/ecommerce/detail/1" },
      { title: "Detail V2", href: "/apps/ecommerce/detail2/1" },
      { title: "List", href: "/apps/ecommerce/list" },
      { title: "Checkout", href: "/apps/ecommerce/checkout" },
      { title: "Add Product", href: "/apps/ecommerce/add-product" },
      { title: "Edit Product", href: "/apps/ecommerce/edit-product" },
    ],
    routes: ["/apps/ecommerce"],
    kinds: ["ecommerce"],
  },
  {
    id: "chats",
    group: "APPS",
    title: "Chats",
    description: "Chat messaging UI",
    href: "/apps/chats",
    icon: "chat-round-unread-line-duotone",
    routes: ["/apps/chats"],
    kinds: ["chats"],
  },
  {
    id: "users",
    group: "APPS",
    title: "Users",
    description: "User profile v1",
    href: "/apps/user-profile/profile",
    icon: "user-rounded-line-duotone",
    children: [
      { title: "Profile", href: "/apps/user-profile/profile" },
      { title: "Followers", href: "/apps/user-profile/followers" },
      { title: "Friends", href: "/apps/user-profile/friends" },
      { title: "Gallery", href: "/apps/user-profile/gallery" },
    ],
    routes: ["/apps/user-profile"],
    kinds: ["profile"],
  },
  {
    id: "users2",
    group: "APPS",
    title: "Users v2",
    description: "User profile v2",
    href: "/apps/user-profile2/profile",
    icon: "user-speak-line-duotone",
    children: [
      { title: "Profile", href: "/apps/user-profile2/profile" },
      { title: "Teams", href: "/apps/user-profile2/teams" },
      { title: "Projects", href: "/apps/user-profile2/projects" },
      { title: "Connections", href: "/apps/user-profile2/connections" },
    ],
    routes: ["/apps/user-profile2"],
    kinds: ["profile"],
  },
  {
    id: "notes",
    group: "APPS",
    title: "Notes",
    description: "Notes app",
    href: "/apps/notes",
    icon: "notification-unread-line-duotone",
    routes: ["/apps/notes"],
    kinds: ["notes"],
  },
  {
    id: "calendar",
    group: "APPS",
    title: "Calendar",
    description: "Calendar app",
    href: "/apps/calendar",
    icon: "calendar-line-duotone",
    routes: ["/apps/calendar"],
    kinds: ["calendar"],
  },
  {
    id: "email",
    group: "APPS",
    title: "Email",
    description: "Email inbox UI",
    href: "/apps/email",
    icon: "mailbox-line-duotone",
    routes: ["/apps/email"],
    kinds: ["email"],
  },
  {
    id: "tickets",
    group: "APPS",
    title: "Tickets",
    description: "Support tickets",
    href: "/apps/tickets",
    icon: "ticket-sale-line-duotone",
    routes: ["/apps/tickets"],
    kinds: ["tickets"],
  },
  {
    id: "kanban",
    group: "APPS",
    title: "Kanban",
    description: "Kanban board",
    href: "/apps/kanban",
    icon: "notes-line-duotone",
    routes: ["/apps/kanban"],
    kinds: ["kanban"],
  },
  {
    id: "invoice",
    group: "APPS",
    title: "Invoice",
    description: "Invoice list/create/edit/detail",
    href: "/apps/invoice/list",
    icon: "checklist-minimalistic-line-duotone",
    children: [
      { title: "List", href: "/apps/invoice/list" },
      { title: "Details", href: "/apps/invoice/detail?id=101" },
      { title: "Create", href: "/apps/invoice/create" },
      { title: "Edit", href: "/apps/invoice/edit?id=101" },
    ],
    routes: ["/apps/invoice"],
    kinds: ["invoice"],
  },

  // PAGES
  {
    id: "casl",
    group: "PAGES",
    title: "Roll Base Access",
    description: "CASL / role demo",
    href: "/theme-pages/casl",
    icon: "folder-with-files-broken",
    routes: ["/theme-pages/casl"],
    kinds: ["casl"],
  },
  {
    id: "pricing",
    group: "PAGES",
    title: "Pricing",
    description: "Pricing plans page",
    href: "/theme-pages/pricing",
    icon: "folder-with-files-broken",
    routes: ["/theme-pages/pricing"],
    kinds: ["page"],
  },
  {
    id: "account-settings",
    group: "PAGES",
    title: "Account Setting",
    description: "Account settings UI",
    href: "/theme-pages/account-settings",
    icon: "folder-with-files-broken",
    routes: ["/theme-pages/account-settings"],
    kinds: ["account-settings"],
  },
  {
    id: "faq",
    group: "PAGES",
    title: "FAQ",
    description: "FAQ accordion page",
    href: "/theme-pages/faq",
    icon: "folder-with-files-broken",
    routes: ["/theme-pages/faq"],
    kinds: ["faq"],
  },
  {
    id: "widgets-cards",
    group: "PAGES",
    title: "Cards",
    description: "Widget cards",
    href: "/widgets/cards",
    icon: "widget-add-line-duotone",
    routes: ["/widgets/cards"],
    kinds: ["cards"],
  },
  {
    id: "widgets-banners",
    group: "PAGES",
    title: "Banners",
    description: "Widget banners",
    href: "/widgets/banners",
    icon: "widget-add-line-duotone",
    routes: ["/widgets/banners"],
    kinds: ["banners"],
  },
  {
    id: "widgets-charts",
    group: "PAGES",
    title: "Charts",
    description: "Widget charts",
    href: "/widgets/charts",
    icon: "widget-add-line-duotone",
    routes: ["/widgets/charts"],
    kinds: ["widgets-charts"],
  },

  // FORMS
  {
    id: "form-elements",
    group: "FORMS",
    title: "Form Elements",
    description: "Autocomplete, button, checkbox, radio, date, slider, switch",
    href: "/forms/form-elements/autocomplete",
    icon: "widget-3-line-duotone",
    children: [
      { title: "Autocomplete", href: "/forms/form-elements/autocomplete" },
      { title: "Button", href: "/forms/form-elements/button" },
      { title: "Checkbox", href: "/forms/form-elements/checkbox" },
      { title: "Radio", href: "/forms/form-elements/radio" },
      { title: "Date Time", href: "/forms/form-elements/date-time" },
      { title: "Slider", href: "/forms/form-elements/slider" },
      { title: "Switch", href: "/forms/form-elements/switch" },
    ],
    routes: ["/forms/form-elements"],
    kinds: [
      "autocomplete",
      "buttons",
      "checkbox",
      "radio",
      "date-time",
      "slider",
      "switch",
    ],
  },
  {
    id: "form-layout",
    group: "FORMS",
    title: "Form Layout",
    description: "Ordinary and grouped form layouts",
    href: "/forms/form-layout",
    icon: "widget-5-line-duotone",
    routes: ["/forms/form-layout"],
    kinds: ["form-layout"],
  },
  {
    id: "form-horizontal",
    group: "FORMS",
    title: "Form Horizontal",
    description: "Horizontal labeled forms",
    href: "/forms/form-horizontal",
    icon: "posts-carousel-horizontal-line-duotone",
    routes: ["/forms/form-horizontal"],
    kinds: ["form-horizontal"],
  },
  {
    id: "form-vertical",
    group: "FORMS",
    title: "Form Vertical",
    description: "Vertical labeled forms",
    href: "/forms/form-vertical",
    icon: "posts-carousel-vertical-line-duotone",
    routes: ["/forms/form-vertical"],
    kinds: ["form-vertical"],
  },
  {
    id: "form-custom",
    group: "FORMS",
    title: "Form Custom",
    description: "Custom designed form controls",
    href: "/forms/form-custom",
    icon: "menu-dots-circle-line-duotone",
    routes: ["/forms/form-custom"],
    kinds: ["form-custom"],
  },
  {
    id: "form-wizard",
    group: "FORMS",
    title: "Form Wizard",
    description: "Multi-step wizard",
    href: "/forms/form-wizard",
    icon: "recive-twice-square-line-duotone",
    routes: ["/forms/form-wizard"],
    kinds: ["form-wizard"],
  },
  {
    id: "form-validation",
    group: "FORMS",
    title: "Form Validation",
    description: "Validation examples",
    href: "/forms/form-validation",
    icon: "shield-warning-line-duotone",
    routes: ["/forms/form-validation"],
    kinds: ["form-validation"],
  },
  {
    id: "tiptap",
    group: "FORMS",
    title: "Tiptap Editor",
    description: "Rich text editor UI",
    href: "/forms/form-tiptap",
    icon: "gallery-edit-line-duotone",
    routes: ["/forms/form-tiptap"],
    kinds: ["tiptap"],
  },

  // TABLES
  {
    id: "table-basic",
    group: "TABLES",
    title: "Basic",
    description: "Basic table variants",
    href: "/tables/basic",
    icon: "tablet-line-duotone",
    routes: ["/tables/basic"],
    kinds: ["table-basic"],
  },
  {
    id: "table-collapsible",
    group: "TABLES",
    title: "Collapsible",
    description: "Collapsible rows table",
    href: "/tables/collapsible",
    icon: "tablet-line-duotone",
    routes: ["/tables/collapsible"],
    kinds: ["table-collapsible"],
  },
  {
    id: "table-enhanced",
    group: "TABLES",
    title: "Enhanced",
    description: "Enhanced selectable table",
    href: "/tables/enhanced",
    icon: "tablet-line-duotone",
    routes: ["/tables/enhanced"],
    kinds: ["table-enhanced"],
  },
  {
    id: "table-fixed-header",
    group: "TABLES",
    title: "Fixed Header",
    description: "Sticky header table",
    href: "/tables/fixed-header",
    icon: "tablet-line-duotone",
    routes: ["/tables/fixed-header"],
    kinds: ["table-fixed-header"],
  },
  {
    id: "table-pagination",
    group: "TABLES",
    title: "Pagination",
    description: "Paginated table",
    href: "/tables/pagination",
    icon: "tablet-line-duotone",
    routes: ["/tables/pagination"],
    kinds: ["table-pagination"],
  },
  {
    id: "table-search",
    group: "TABLES",
    title: "Search",
    description: "Searchable product table",
    href: "/tables/search",
    icon: "tablet-line-duotone",
    routes: ["/tables/search"],
    kinds: ["table-search"],
  },

  // AUTH
  {
    id: "auth",
    group: "AUTH",
    title: "Auth",
    description: "Login and register pages",
    href: "/authentication/login",
    icon: "login-2-broken",
    children: [
      { title: "Login", href: "/authentication/login" },
      { title: "Register", href: "/authentication/register" },
    ],
    routes: ["/authentication"],
    kinds: ["page"],
  },
];

export const MODULE_BY_ID = Object.fromEntries(
  MODULE_REGISTRY.map((m) => [m.id, m]),
) as Record<ModuleId, ModuleDefinition>;

export const ALL_MODULE_IDS = MODULE_REGISTRY.map((m) => m.id);
