"use client";

import { Box, CircularProgress, Typography } from "@mui/material";

type PageLoadingProps = {
  label?: string;
  fullHeight?: boolean;
};

export default function PageLoading({
  label = "Loading…",
  fullHeight = true,
}: PageLoadingProps) {
  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        width: "100%",
        minHeight: fullHeight ? "calc(100vh - 220px)" : 240,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        py: 6,
      }}
    >
      <CircularProgress size={42} thickness={4} sx={{ color: "primary.main" }} />
      <Typography variant="subtitle1" sx={{ color: "text.secondary", fontWeight: 500 }}>
        {label}
      </Typography>
    </Box>
  );
}
