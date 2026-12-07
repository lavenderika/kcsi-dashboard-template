import type { ModuleKind } from "@/components/modules/moduleKinds";
import { ENABLE_ALL_MODULES, ENABLED_MODULES } from "./enabled";
import {
  ALL_MODULE_IDS,
  MODULE_BY_ID,
  MODULE_REGISTRY,
  type ModuleId,
} from "./registry";

const enabledSet: ReadonlySet<ModuleId> = ENABLE_ALL_MODULES
  ? new Set(ALL_MODULE_IDS)
  : new Set(ENABLED_MODULES);

export function isModuleEnabled(id: ModuleId): boolean {
  return enabledSet.has(id);
}

export function getEnabledModules() {
  return MODULE_REGISTRY.filter((m) => enabledSet.has(m.id));
}

export function getModuleIdForKind(kind: ModuleKind): ModuleId | null {
  const hit = MODULE_REGISTRY.find((m) => m.kinds.includes(kind));
  return hit?.id ?? null;
}

export function isKindEnabled(kind: ModuleKind): boolean {
  // Fallback kinds used by multiple modules — allow if any owner is enabled.
  if (kind === "page" || kind === "form" || kind === "table" || kind === "profile") {
    return MODULE_REGISTRY.some(
      (m) => m.kinds.includes(kind) && enabledSet.has(m.id),
    );
  }
  const id = getModuleIdForKind(kind);
  if (!id) return true;
  return enabledSet.has(id);
}

/** Normalize path (strip query/hash, trailing slash except root). */
export function normalizePath(path: string): string {
  const bare = path.split("?")[0]?.split("#")[0] || "/";
  if (bare.length > 1 && bare.endsWith("/")) return bare.slice(0, -1);
  return bare || "/";
}

export function getModuleIdForRoute(path: string): ModuleId | null {
  const p = normalizePath(path);

  // Exact / prefers dashboard over catch-alls
  if (p === "/") return "dashboard";

  // Longest matching route prefix wins
  let best: { id: ModuleId; len: number } | null = null;
  for (const mod of MODULE_REGISTRY) {
    for (const route of mod.routes) {
      if (route === "/") continue;
      if (p === route || p.startsWith(`${route}/`)) {
        if (!best || route.length > best.len) {
          best = { id: mod.id, len: route.length };
        }
      }
    }
  }
  return best?.id ?? null;
}

export function isRouteEnabled(path: string): boolean {
  const id = getModuleIdForRoute(path);
  if (!id) return true;
  return enabledSet.has(id);
}

export function getModuleMeta(id: ModuleId) {
  return MODULE_BY_ID[id];
}
