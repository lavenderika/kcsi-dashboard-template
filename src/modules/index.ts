export type { ModuleId, ModuleGroup, ModuleDefinition } from "./registry";
export { MODULE_REGISTRY, MODULE_BY_ID, ALL_MODULE_IDS } from "./registry";
export { ENABLE_ALL_MODULES, ENABLED_MODULES } from "./enabled";
export {
  isModuleEnabled,
  isKindEnabled,
  isRouteEnabled,
  getEnabledModules,
  getModuleIdForRoute,
  getModuleIdForKind,
  getModuleMeta,
  normalizePath,
} from "./access";
export { buildMenuItems } from "./menu";
export type { MenuItem } from "./menu";
export {
  ROUTES,
  ALL_REGISTRY_PATHS,
  MODULE_PRIMARY_PATH,
  MODULE_ROUTE_PREFIXES,
} from "./routes";
export type { AppRoutes } from "./routes";
