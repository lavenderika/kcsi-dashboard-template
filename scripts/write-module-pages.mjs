import fs from "node:fs";
import path from "node:path";

const root = path.resolve("src/app/(DashboardLayout)");

const routes = [
  "dashboards/dashboard2",
  "frontend-pages/homepage",
  "frontend-pages/about",
  "frontend-pages/blog",
  "frontend-pages/blog-detail",
  "frontend-pages/contact",
  "frontend-pages/portfolio",
  "frontend-pages/pricing",
  "apps/contacts",
  "apps/chats",
  "apps/notes",
  "apps/calendar",
  "apps/email",
  "apps/tickets",
  "apps/kanban",
  "apps/user-profile/profile",
  "apps/user-profile/followers",
  "apps/user-profile/friends",
  "apps/user-profile/gallery",
  "apps/user-profile2/profile",
  "apps/user-profile2/teams",
  "apps/user-profile2/projects",
  "apps/user-profile2/connections",
  "apps/blog/post",
  "apps/blog/detail",
  "apps/ecommerce/shop",
  "apps/ecommerce/shop2",
  "apps/ecommerce/detail",
  "apps/ecommerce/detail2",
  "apps/ecommerce/list",
  "apps/ecommerce/checkout",
  "apps/ecommerce/add-product",
  "apps/ecommerce/edit-product",
  "apps/invoice/list",
  "apps/invoice/detail",
  "apps/invoice/create",
  "apps/invoice/edit",
  "theme-pages/casl",
  "theme-pages/pricing",
  "theme-pages/account-settings",
  "theme-pages/faq",
  "landingpage",
  "widgets/cards",
  "widgets/banners",
  "widgets/charts",
  "forms/form-elements/autocomplete",
  "forms/form-elements/button",
  "forms/form-elements/checkbox",
  "forms/form-elements/radio",
  "forms/form-elements/date-time",
  "forms/form-elements/slider",
  "forms/form-elements/switch",
  "forms/form-layout",
  "forms/form-horizontal",
  "forms/form-vertical",
  "forms/form-custom",
  "forms/form-wizard",
  "forms/form-validation",
  "forms/form-tiptap",
  "ui-components/alert",
  "ui-components/accordion",
  "ui-components/avatar",
  "ui-components/chip",
  "ui-components/dialog",
  "ui-components/list",
  "ui-components/popover",
  "ui-components/rating",
  "ui-components/tabs",
  "ui-components/tooltip",
  "ui-components/transfer-list",
  "ui-components/typography",
  "tables/basic",
  "tables/collapsible",
  "tables/enhanced",
  "tables/fixed-header",
  "tables/pagination",
  "tables/search",
  "react-tables/basic",
  "react-tables/dense",
  "react-tables/filter",
  "react-tables/row-selection",
  "react-tables/pagination",
  "react-tables/sorting",
  "react-tables/column-visiblity",
  "react-tables/drag-n-drop",
  "react-tables/editable",
  "react-tables/empty",
  "react-tables/expanding",
  "react-tables/sticky",
  "muicharts/barcharts",
  "muicharts/linecharts/line",
  "muicharts/linecharts/area",
  "muicharts/piecharts",
  "muicharts/scattercharts",
  "muicharts/sparklinecharts",
  "muicharts/gaugecharts",
  "mui-trees/simpletree/simpletree-items",
  "mui-trees/simpletree/simpletree-selection",
  "mui-trees/simpletree/simpletree-expansion",
  "mui-trees/simpletree/simpletree-customization",
  "mui-trees/simpletree/simpletree-focus",
  "charts/line",
  "charts/gradient",
  "charts/area",
  "charts/candlestick",
  "charts/column",
  "charts/doughnut",
  "charts/radialbar",
  "auth/auth1/login",
  "auth/auth2/login",
  "auth/auth1/register",
  "auth/auth2/register",
  "auth/auth1/forgot-password",
  "auth/auth2/forgot-password",
  "auth/auth1/two-steps",
  "auth/auth2/two-steps",
  "auth/error",
  "auth/maintenance",
  "menu-level/l1",
  "menu-level/l1-1",
  "menu-level/l2",
  "menu-level/l2-1",
  "menu-level/l3",
  "menu-level/l3-1",
  "other/subcaption",
  "other/chip",
  "other/outlined",
];

function titleFromRoute(route) {
  const last = route.split("/").pop() || "Module";
  return last.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

const pageTpl = (title, route) => `"use client";

import ModulePage from "@/components/modules/ModulePage";

export default function Page() {
  return (
    <ModulePage
      title="${title}"
      routeHint="${route}"
      description="Local ${title} module for KCSI Template."
    />
  );
}
`;

for (const route of routes) {
  const dir = path.join(root, route);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "page.tsx");
  fs.writeFileSync(file, pageTpl(titleFromRoute(route), route), "utf8");
  console.log("wrote", route);
}

console.log("done", routes.length);
