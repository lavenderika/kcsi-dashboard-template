import { buildMenuItems, type MenuItem } from "@/modules";

export type MenuitemsType = MenuItem;

/**
 * Sidebar menu is generated from the module registry + `src/modules/enabled.ts`.
 * To show/hide features, edit `ENABLED_MODULES` (or set `ENABLE_ALL_MODULES`).
 */
const Menuitems: MenuitemsType[] = buildMenuItems();

export default Menuitems;
