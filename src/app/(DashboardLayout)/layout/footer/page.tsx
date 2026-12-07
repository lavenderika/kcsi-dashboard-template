"use client";

import { Box, Stack, Typography } from "@mui/material";
import { useColorMode } from "@/app/context/ColorModeContext";
import { useLocale } from "@/app/context/LocaleContext";
import { BRAND_NAME } from "@/app/context/BrandingContext";
import { accentSoftRgba } from "@/utils/theme/accents";

const Footer = () => {
  const { mode, accentMain } = useColorMode();
  const { t } = useLocale();
  const isDark = mode === "dark";

  return (
    <Box
      component="footer"
      sx={{
        mt: { xs: 1, sm: 1.5 },
        px: { xs: 0.5, sm: 0 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: { xs: 1, sm: 2 },
          minHeight: { xs: 56, sm: 64 },
          px: { xs: 2, sm: 2.5 },
          py: { xs: 1.25, sm: 1.5 },
          borderRadius: "13px",
          bgcolor: "background.paper",
          backdropFilter: "blur(4px)",
          boxShadow: isDark
            ? "0 2px 6px rgba(0,0,0,.35)"
            : "0 2px 6px rgba(37,83,185,.1)",
        }}
      >
        <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", minWidth: 0 }}>
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: "primary.main",
              flexShrink: 0,
              boxShadow: `0 0 0 4px ${accentSoftRgba(accentMain, 0.12)}`,
            }}
          />
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: { xs: "0.875rem", sm: "0.95rem" },
              color: "text.primary",
              letterSpacing: "0.01em",
              lineHeight: 1.3,
            }}
          >
            {BRAND_NAME}
          </Typography>
        </Stack>

        <Typography
          sx={{
            fontWeight: 400,
            fontSize: { xs: "0.8rem", sm: "0.875rem" },
            color: "text.secondary",
            lineHeight: 1.3,
          }}
        >
          {t("footer.rights")}
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
