import type { ModuleId } from "./registry";

/**
 * KCSI Template — module switchboard
 * --------------------------------
 * Edit THIS file when starting a new project from the template.
 *
 * 1) Keep `ENABLE_ALL_MODULES = true` to show the full template catalog.
 * 2) Or set it to `false` and list only what you need in `ENABLED_MODULES`.
 *
 * Example (lean CRM-style app):
 *   ENABLE_ALL_MODULES = false
 *   ENABLED_MODULES = ["dashboard", "contacts", "invoice", "auth"]
 */

/** When true, every module in the registry is active (template showcase). */
export const ENABLE_ALL_MODULES = true;

/**
 * Active modules when `ENABLE_ALL_MODULES` is false.
 * IDs must match `src/modules/registry.ts`.
 */
export const ENABLED_MODULES: ModuleId[] = [
  "dashboard",
  "contacts",
  "invoice",
  "form-validation",
  "table-basic",
  "auth",
];
