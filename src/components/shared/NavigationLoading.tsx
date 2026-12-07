"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Box, CircularProgress, Fade } from "@mui/material";

type NavLoadingContextValue = {
  loading: boolean;
  start: () => void;
};

const NavLoadingContext = createContext<NavLoadingContextValue>({
  loading: false,
  start: () => undefined,
});

export function useNavLoading() {
  return useContext(NavLoadingContext);
}

function NavigationLoadingProviderInner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const search = searchParams?.toString() ?? "";

  const start = useCallback(() => {
    setLoading(true);
  }, []);

  useEffect(() => {
    setLoading(false);
  }, [pathname, search]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement | null)?.closest?.(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const hrefAttr = anchor.getAttribute("href");
      if (!hrefAttr || hrefAttr.startsWith("#")) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      if (/^(https?:|mailto:|tel:)/i.test(hrefAttr)) return;

      try {
        const url = new URL(hrefAttr, window.location.origin);
        if (url.origin !== window.location.origin) return;
        const next = `${url.pathname}${url.search}`;
        const current = `${window.location.pathname}${window.location.search}`;
        if (next !== current) setLoading(true);
      } catch {
        // ignore invalid href
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const value = useMemo(() => ({ loading, start }), [loading, start]);

  return (
    <NavLoadingContext.Provider value={value}>{children}</NavLoadingContext.Provider>
  );
}

export function NavigationLoadingProvider({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={children}>
      <NavigationLoadingProviderInner>{children}</NavigationLoadingProviderInner>
    </Suspense>
  );
}

export function NavigationLoadingOverlay() {
  const { loading } = useNavLoading();

  return (
    <Fade in={loading} unmountOnExit>
      <Box
        aria-busy={loading}
        aria-live="polite"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(17, 28, 45, 0.55)"
              : "rgba(240, 245, 249, 0.72)",
          backdropFilter: "blur(2px)",
          borderRadius: "12px",
          minHeight: 280,
        }}
      >
        <CircularProgress size={42} thickness={4} sx={{ color: "primary.main" }} />
      </Box>
    </Fade>
  );
}
