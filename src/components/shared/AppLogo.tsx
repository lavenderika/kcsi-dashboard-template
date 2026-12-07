"use client";

import Link from "next/link";
import { Box, SxProps, Theme, Typography } from "@mui/material";
import { BRAND_NAME, useBranding } from "@/app/context/BrandingContext";
import { useColorMode } from "@/app/context/ColorModeContext";

type AppLogoProps = {
  /** icon = mark only; full = mark (+ optional brand text when custom/showText) */
  variant?: "icon" | "full";
  href?: string | false;
  height?: number;
  iconSize?: number;
  showText?: boolean;
  alt?: string;
  sx?: SxProps<Theme>;
  textSx?: SxProps<Theme>;
};

/**
 * Single source of truth for the app logo.
 * Default = KCSI icon mark that swaps for light/dark mode.
 * Custom upload via Branding settings overrides both.
 */
export default function AppLogo({
  variant = "full",
  href = "/",
  height = 48,
  iconSize,
  showText,
  alt = BRAND_NAME,
  sx,
  textSx,
}: AppLogoProps) {
  const { logoIcon, getLogoFull, hasCustomLogo, ready } = useBranding();
  const { mode } = useColorMode();
  const isDark = mode === "dark";

  const markSize = iconSize ?? height;
  const withText = showText ?? false;

  // Default logo is always the mode-aware icon; custom upload uses logoIcon
  const src = hasCustomLogo
    ? logoIcon
    : getLogoFull(isDark ? "dark" : "light");

  const image = (
    <Box
      component="img"
      src={ready ? src : getLogoFull(isDark ? "dark" : "light")}
      alt={alt}
      sx={{
        height: markSize,
        width: markSize,
        objectFit: "contain",
        objectPosition: "center",
        display: "block",
        borderRadius: hasCustomLogo ? "8px" : "12px",
        flexShrink: 0,
        backgroundColor: "transparent",
      }}
    />
  );

  const content = (
    <Box
      sx={[
        {
          display: "inline-flex",
          alignItems: "center",
          gap: 1.1,
          minWidth: 0,
          textDecoration: "none",
          color: "inherit",
        },
        ...(sx ? (Array.isArray(sx) ? sx : [sx]) : []),
      ]}
    >
      {image}
      {withText ? (
        <Typography
          component="span"
          sx={[
            {
              fontWeight: 700,
              fontSize: height >= 40 ? "1.15rem" : "1rem",
              letterSpacing: "-0.02em",
              color: "text.primary",
              lineHeight: 1.2,
              whiteSpace: "nowrap",
            },
            ...(textSx ? (Array.isArray(textSx) ? textSx : [textSx]) : []),
          ]}
        >
          {BRAND_NAME}
        </Typography>
      ) : null}
    </Box>
  );

  if (href === false) return content;

  return (
    <Box
      component={Link}
      href={href}
      sx={{
        display: "inline-flex",
        textDecoration: "none",
        color: "inherit",
        borderRadius: "0 !important",
      }}
    >
      {content}
    </Box>
  );
}
