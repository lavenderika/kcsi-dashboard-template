export type ModuleKind =
  | "dashboard"
  | "contacts"
  | "chats"
  | "notes"
  | "calendar"
  | "email"
  | "tickets"
  | "kanban"
  | "profile"
  | "blog"
  | "ecommerce"
  | "invoice"
  | "form"
  | "table"
  | "page"
  | "casl"
  | "account-settings"
  | "faq"
  | "cards"
  | "banners"
  | "widgets-charts"
  | "autocomplete"
  | "buttons"
  | "checkbox"
  | "radio"
  | "date-time"
  | "slider"
  | "switch"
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
  | "table-search";

export function inferModuleKind(routeOrTitle: string): ModuleKind {
  const s = routeOrTitle.toLowerCase();

  if (s.includes("dashboard")) return "dashboard";

  // APPS
  if (s.includes("apps/contacts") || s.endsWith("/contacts") || s === "contacts") {
    return "contacts";
  }
  if (s.includes("chat")) return "chats";
  if (s.includes("note")) return "notes";
  if (s.includes("calendar")) return "calendar";
  if (s.includes("email") || s.includes("mail")) return "email";
  if (s.includes("ticket")) return "tickets";
  if (s.includes("kanban")) return "kanban";
  if (
    s.includes("user-profile") ||
    s.includes("follower") ||
    s.includes("friend") ||
    s.includes("gallery") ||
    s.includes("teams") ||
    s.includes("projects") ||
    s.includes("connection")
  ) {
    return "profile";
  }
  if (s.includes("blog") || s.includes("/post")) return "blog";
  if (
    s.includes("ecommerce") ||
    s.includes("shop") ||
    s.includes("product") ||
    s.includes("checkout")
  ) {
    return "ecommerce";
  }
  if (s.includes("invoice")) return "invoice";

  // FORM ELEMENTS — dedicated KCSI pages
  if (s.includes("autocomplete")) return "autocomplete";
  if (
    s.includes("form-elements/button") ||
    s.endsWith("/button") ||
    s === "button"
  ) {
    return "buttons";
  }
  if (
    s.includes("form-elements/checkbox") ||
    s.endsWith("/checkbox") ||
    s === "checkbox"
  ) {
    return "checkbox";
  }
  if (
    s.includes("form-elements/radio") ||
    s.endsWith("/radio") ||
    s === "radio"
  ) {
    return "radio";
  }
  if (
    s.includes("form-elements/date-time") ||
    s.includes("date-time") ||
    s === "date-time" ||
    s === "datepicker" ||
    s === "date picker"
  ) {
    return "date-time";
  }
  if (
    s.includes("form-elements/slider") ||
    s.endsWith("/slider") ||
    s === "slider"
  ) {
    return "slider";
  }
  if (
    s.includes("form-elements/switch") ||
    s.endsWith("/switch") ||
    s === "switch"
  ) {
    return "switch";
  }

  // FORMS — dedicated KCSI pages
  if (s.includes("form-layout") || s === "form layout" || s === "form layouts") {
    return "form-layout";
  }
  if (s.includes("form-horizontal") || s === "form horizontal" || s === "horizontal form") {
    return "form-horizontal";
  }
  if (s.includes("form-vertical") || s === "form vertical" || s === "vertical form") {
    return "form-vertical";
  }
  if (s.includes("form-custom") || s === "form custom" || s === "custom form") {
    return "form-custom";
  }
  if (s.includes("form-wizard") || s === "form wizard" || s.includes("wizard")) {
    return "form-wizard";
  }
  if (
    s.includes("form-validation") ||
    s === "form validation" ||
    s.includes("validation")
  ) {
    return "form-validation";
  }
  if (s.includes("tiptap") || s.includes("form-tiptap") || s.includes("editor")) {
    return "tiptap";
  }
  if (
    s.includes("form") ||
    s.includes("tiptap") ||
    s.includes("wizard") ||
    s.includes("validation")
  ) {
    return "form";
  }

  // TABLES — dedicated KCSI pages
  if (
    s.includes("tables/basic") ||
    s === "basic table" ||
    (s.includes("table") && s.includes("basic"))
  ) {
    return "table-basic";
  }
  if (s.includes("collapsible")) return "table-collapsible";
  if (s.includes("enhanced")) return "table-enhanced";
  if (s.includes("fixed-header") || s.includes("fixed header")) {
    return "table-fixed-header";
  }
  if (
    s.includes("tables/pagination") ||
    s === "pagination table" ||
    (s.includes("table") && s.includes("pagination"))
  ) {
    return "table-pagination";
  }
  if (
    s.includes("tables/search") ||
    s === "search table" ||
    (s.includes("table") && s.includes("search"))
  ) {
    return "table-search";
  }
  if (s.includes("table")) return "table";

  if (s.includes("widgets/charts") || s === "charts" || s.endsWith("/charts")) {
    return "widgets-charts";
  }

  if (s.includes("widgets/cards") || s === "cards" || s.endsWith("/cards")) {
    return "cards";
  }

  if (s.includes("widgets/banners") || s === "banners" || s.endsWith("/banners")) {
    return "banners";
  }

  if (s.includes("casl") || s.includes("rollbase") || s.includes("roll-base") || s.includes("roll base")) {
    return "casl";
  }

  if (s.includes("account-settings") || s.includes("account setting") || s.includes("account settings")) {
    return "account-settings";
  }

  if (s.includes("faq")) {
    return "faq";
  }

  // PAGES
  if (s.includes("theme-pages") || s.includes("pricing")) {
    return "page";
  }

  return "page";
}
