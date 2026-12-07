"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  getModuleIdForRoute,
  isRouteEnabled,
  normalizePath,
} from "@/modules";
import DisabledModule from "./DisabledModule";

/**
 * Blocks direct URL access to disabled modules (including pages
 * that do not go through ModulePage).
 */
export default function ModuleRouteGuard({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const path = normalizePath(pathname);
  const moduleId = getModuleIdForRoute(path);
  const enabled = isRouteEnabled(path);

  if (!enabled) {
    return (
      <DisabledModule
        title={moduleId ? moduleId : path}
        moduleId={moduleId}
      />
    );
  }

  return <>{children}</>;
}
