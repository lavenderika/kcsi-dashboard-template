"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { baselightTheme, plus } from "@/utils/theme/DefaultColors";
import {
  DEFAULT_ACCENT_HEX,
  accentDarkSurface,
  accentLightTint,
  normalizeHex,
} from "@/utils/theme/accents";

type Mode = "light" | "dark";

type ColorModeContextValue = {
  mode: Mode;
  toggleColorMode: () => void;
  setMode: (mode: Mode) => void;
  /** Current accent hex (#rrggbb) */
  accentMain: string;
  setAccentMain: (hex: string) => void;
  resetAccent: () => void;
};

const ColorModeContext = createContext<ColorModeContextValue>({
  mode: "light",
  toggleColorMode: () => {},
  setMode: () => {},
  accentMain: DEFAULT_ACCENT_HEX,
  setAccentMain: () => {},
  resetAccent: () => {},
});

export const useColorMode = () => useContext(ColorModeContext);

const basedarkTheme = createTheme({
  direction: "ltr",
  palette: {
    mode: "dark",
    primary: {
      main: DEFAULT_ACCENT_HEX,
      light: "#1e3248",
      dark: DEFAULT_ACCENT_HEX,
    },
    secondary: {
      main: "#7C8FAC",
      light: "#1e3248",
      dark: "#7C8FAC",
    },
    success: {
      main: "#4bd08b",
      light: "#1b3c31",
      dark: "#4bd08b",
      contrastText: "#ffffff",
    },
    info: {
      main: "#46caeb",
      light: "#1a3644",
      dark: "#46caeb",
      contrastText: "#ffffff",
    },
    error: {
      main: "#fb977d",
      light: "#4b3133",
      dark: "#fb977d",
      contrastText: "#ffffff",
    },
    warning: {
      main: "#f8c076",
      light: "#4d3a2a",
      dark: "#f8c076",
      contrastText: "#ffffff",
    },
    grey: {
      100: "#333F55",
      200: "#465670",
      300: "#7C8FAC",
      400: "#DFE5EF",
      500: "#EAEFF4",
      600: "#F2F6FA",
    },
    text: {
      primary: "#FFFFFF",
      secondary: "#C5D0DE",
      disabled: "rgba(255,255,255,0.38)",
    },
    action: {
      disabledBackground: "rgba(73,82,88,0.12)",
      hoverOpacity: 0.08,
      hover: "#333F55",
    },
    divider: "#333F55",
    background: {
      default: "#1a2537",
      paper: "#111c2d",
    },
  },
  typography: baselightTheme.typography,
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#1a2537",
          color: "#FFFFFF",
          fontFamily: plus.style.fontFamily,
        },
        a: {
          color: "inherit",
          textDecoration: "none !important",
        },
        "a:hover, a:focus, a:active, a:visited": {
          textDecoration: "none !important",
        },
        ".MuiPaper-elevation9, .MuiPopover-root .MuiPaper-elevation": {
          boxShadow: "0 2px 6px rgba(0,0,0,.35) !important",
        },
        ".rounded-bars .apexcharts-bar-series.apexcharts-plot-series .apexcharts-series path":
          {
            clipPath: "inset(0 0 5% 0 round 20px)",
          },
        // Dark scrollbars (SimpleBar + native)
        ".simplebar-track": {
          backgroundColor: "transparent !important",
        },
        ".simplebar-track.simplebar-vertical, .simplebar-track.simplebar-horizontal":
          {
            backgroundColor: "rgba(255,255,255,0.06) !important",
          },
        ".simplebar-scrollbar:before": {
          backgroundColor: "rgba(255,255,255,0.35) !important",
        },
        ".simplebar-scrollbar.simplebar-visible:before": {
          backgroundColor: "rgba(255,255,255,0.5) !important",
        },
        "*::-webkit-scrollbar": {
          width: 8,
          height: 8,
        },
        "*::-webkit-scrollbar-track": {
          background: "rgba(255,255,255,0.06)",
        },
        "*::-webkit-scrollbar-thumb": {
          background: "rgba(255,255,255,0.28)",
          borderRadius: 8,
        },
        img: {
          maxWidth: "100%",
          height: "auto",
        },
        "html, body": {
          overflowX: "hidden",
          maxWidth: "100%",
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
          maxWidth: "100%",
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: "inherit",
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          color: "#C5D0DE",
          "&.Mui-focused": { color: "#FFFFFF" },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "#C5D0DE",
          "&.Mui-focused": { color: "#FFFFFF" },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "25px",
          backgroundColor: "#1a2537",
          color: "#FFFFFF",
          "& .MuiOutlinedInput-notchedOutline": {
            borderRadius: "25px",
            borderColor: "#333F55",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#465670",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--kcsi-primary, #0085db)",
            borderWidth: "1px",
          },
          "& input, & textarea": {
            color: "#FFFFFF",
            WebkitTextFillColor: "#FFFFFF",
          },
          "& input::placeholder, & textarea::placeholder": {
            color: "rgba(255,255,255,0.45)",
            opacity: 1,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "18px",
          color: "#FFFFFF",
          backgroundImage: "none",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          color: "#FFFFFF",
          backgroundImage: "none",
        },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: { color: "#FFFFFF" },
        secondary: { color: "#C5D0DE" },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          boxShadow: "none",
          borderRadius: "25px",
        },
        outlined: {
          borderColor: "#465670",
          color: "#FFFFFF",
          "&:hover": {
            borderColor: "#7C8FAC",
            backgroundColor: "rgba(255,255,255,0.04)",
          },
        },
      },
    },
  },
});

function buildThemed(mode: Mode, accentMain: string) {
  const base = mode === "dark" ? basedarkTheme : baselightTheme;
  const primaryLight =
    mode === "dark" ? accentDarkSurface(accentMain) : accentLightTint(accentMain);
  const primaryDark =
    mode === "dark" ? accentMain : mixTowardBlack(accentMain, 0.12);

  return createTheme(base, {
    palette: {
      primary: {
        main: accentMain,
        light: primaryLight,
        dark: primaryDark,
        contrastText: "#ffffff",
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          containedPrimary: {
            backgroundColor: accentMain,
            "&:hover": { backgroundColor: primaryDark },
          },
          outlinedPrimary: {
            borderColor: accentMain,
            color: accentMain,
            "&:hover": {
              borderColor: primaryDark,
              backgroundColor: primaryLight,
            },
          },
          textPrimary: {
            color: accentMain,
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          colorPrimary: {
            color: accentMain,
          },
        },
      },
      MuiFab: {
        styleOverrides: {
          primary: {
            backgroundColor: accentMain,
            "&:hover": { backgroundColor: primaryDark },
          },
        },
      },
      MuiCheckbox: {
        styleOverrides: {
          colorPrimary: {
            "&.Mui-checked": { color: accentMain },
          },
        },
      },
      MuiRadio: {
        styleOverrides: {
          colorPrimary: {
            "&.Mui-checked": { color: accentMain },
          },
        },
      },
      MuiSwitch: {
        styleOverrides: {
          colorPrimary: {
            "&.Mui-checked": { color: accentMain },
            "&.Mui-checked + .MuiSwitch-track": {
              backgroundColor: accentMain,
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          colorPrimary: {
            backgroundColor: primaryLight,
            color: accentMain,
          },
          filledPrimary: {
            backgroundColor: accentMain,
            color: "#fff",
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            // Dark mode: selected/hover text stays bright
            ...(mode === "dark"
              ? {
                  color: "rgba(255,255,255,0.72)",
                  "&:hover": { color: "#FFFFFF" },
                  "&.Mui-selected": { color: "#FFFFFF" },
                }
              : {
                  "&.Mui-selected": { color: accentMain },
                }),
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: { backgroundColor: accentMain },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root:
            mode === "dark"
              ? {
                  "&:hover": { color: "#FFFFFF" },
                  "&.Mui-selected": { color: "#FFFFFF" },
                  "&.Mui-selected:hover": { color: "#FFFFFF" },
                }
              : undefined,
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          colorPrimary: { backgroundColor: primaryLight },
          barColorPrimary: { backgroundColor: accentMain },
        },
      },
      MuiCircularProgress: {
        styleOverrides: {
          colorPrimary: { color: accentMain },
        },
      },
      MuiBadge: {
        styleOverrides: {
          colorPrimary: { backgroundColor: accentMain },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: {
            color: mode === "dark" ? "#FFFFFF" : accentMain,
            "&:hover": {
              color: mode === "dark" ? "#FFFFFF" : accentMain,
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: `${accentMain} !important`,
              borderWidth: "1px",
            },
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          ":root": {
            "--kcsi-primary": accentMain,
            "--kcsi-primary-light": primaryLight,
            "--kcsi-primary-dark": primaryDark,
          },
        },
      },
    },
  });
}

function mixTowardBlack(hex: string, t: number) {
  // local helper to avoid circular import churn — darken accent for hover
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const n = parseInt(full, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const nr = Math.max(0, Math.min(255, Math.round(r * (1 - t))));
  const ng = Math.max(0, Math.min(255, Math.round(g * (1 - t))));
  const nb = Math.max(0, Math.min(255, Math.round(b * (1 - t))));
  return `#${[nr, ng, nb].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

export function ColorModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<Mode>("light");
  const [accentMain, setAccentMainState] = useState(DEFAULT_ACCENT_HEX);

  useEffect(() => {
    const savedMode = window.localStorage.getItem("kcsi-color-mode") as Mode | null;
    if (savedMode === "light" || savedMode === "dark") {
      setModeState(savedMode);
    }
    const savedAccent = window.localStorage.getItem("kcsi-accent-hex");
    const legacy = window.localStorage.getItem("kcsi-accent");
    const fromHex = normalizeHex(savedAccent);
    if (fromHex) {
      setAccentMainState(fromHex);
    } else if (legacy === "blue" || !legacy) {
      setAccentMainState(DEFAULT_ACCENT_HEX);
    } else if (legacy?.startsWith("#")) {
      const n = normalizeHex(legacy);
      if (n) setAccentMainState(n);
    }
  }, []);

  const setMode = (next: Mode) => {
    setModeState(next);
    window.localStorage.setItem("kcsi-color-mode", next);
  };

  const setAccentMain = (hex: string) => {
    const next = normalizeHex(hex) ?? DEFAULT_ACCENT_HEX;
    setAccentMainState(next);
    window.localStorage.setItem("kcsi-accent-hex", next);
  };

  const resetAccent = () => {
    setAccentMain(DEFAULT_ACCENT_HEX);
  };

  const toggleColorMode = () => {
    setMode(mode === "light" ? "dark" : "light");
  };

  const theme = useMemo(
    () => buildThemed(mode, accentMain),
    [mode, accentMain]
  );

  useEffect(() => {
    const root = document.documentElement;
    const light =
      mode === "dark" ? accentDarkSurface(accentMain) : accentLightTint(accentMain);
    const dark = mixTowardBlack(accentMain, 0.12);
    root.style.setProperty("--kcsi-primary", accentMain);
    root.style.setProperty("--kcsi-primary-light", light);
    root.style.setProperty("--kcsi-primary-dark", dark);
  }, [mode, accentMain]);

  const value = useMemo(
    () => ({
      mode,
      toggleColorMode,
      setMode,
      accentMain,
      setAccentMain,
      resetAccent,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, accentMain]
  );

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
}
