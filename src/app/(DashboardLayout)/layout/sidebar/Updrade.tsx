"use client";

import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { useLocale } from "@/app/context/LocaleContext";

export const Upgrade = () => {
  const { t } = useLocale();

  return (
    <Box sx={{ pb: 0, mt: 5 }}>
      <Box
        sx={{
          pl: 2,
          pr: 2,
          backgroundColor: (theme) => theme.palette.secondary.light,
          borderRadius: "10px",
          position: "relative",
          display: "flex",
          minHeight: 110,
        }}
      >
        <Box sx={{ right: "-20px", position: "absolute", width: "110px", bottom: "16px" }}>
          <Image src="/images/backgrounds/sidebar-card-bg.svg" alt="KCSI" width={110} height={90} />
        </Box>

        <Box sx={{ pb: 3, pt: 3, maxWidth: "70%" }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
            {t("sidebar.upgradeTitle")}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {t("sidebar.upgradeSubtitle")}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
