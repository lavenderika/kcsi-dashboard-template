"use client";

import { Box, Stack, Typography } from "@mui/material";
import { IconChartBar, IconArrowDownLeft, IconCurrencyDollar } from "@tabler/icons-react";

type Props = {
  value: string;
  change: string;
  label: string;
  icon?: "sales" | "refunds" | "earnings";
  changeTone?: "up" | "down";
};

const iconMap = {
  sales: IconChartBar,
  refunds: IconArrowDownLeft,
  earnings: IconCurrencyDollar,
};

const MetricCard = ({
  value,
  change,
  label,
  icon = "sales",
  changeTone = "up",
}: Props) => {
  const IconCmp = iconMap[icon];

  return (
    <Box
      sx={{
        p: "30px",
        borderRadius: "18px",
        bgcolor: "primary.main",
        color: "#fff",
        height: "100%",
        minHeight: 170,
        boxShadow: "0 2px 6px rgba(37,83,185,.1)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: "50%",
          bgcolor: "rgba(255,255,255,0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2.5,
          position: "relative",
          zIndex: 1,
        }}
      >
        <IconCmp size={22} stroke={1.6} color="#fff" />
      </Box>
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "baseline", mb: 0.5, position: "relative", zIndex: 1 }}
      >
        <Typography variant="h4" sx={{ fontWeight: 700, lineHeight: 1.2, color: "#fff" }}>
          {value}
        </Typography>
        <Typography
          variant="subtitle2"
          sx={{
            fontWeight: 600,
            fontSize: 13,
            color: changeTone === "up" ? "#4bd08b" : "rgba(255,255,255,0.9)",
          }}
        >
          {change}
        </Typography>
      </Stack>
      <Typography
        variant="subtitle2"
        sx={{ color: "rgba(255,255,255,0.85)", mt: "auto", position: "relative", zIndex: 1 }}
      >
        {label}
      </Typography>
      <Box
        component="img"
        src="/images/backgrounds/metric-wave.svg"
        alt=""
        className="top-img"
        sx={{
          position: "absolute",
          right: 0,
          top: 0,
          width: 120,
          height: 80,
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          right: -24,
          bottom: -28,
          width: 100,
          height: 100,
          borderRadius: "50%",
          bgcolor: "rgba(255,255,255,0.08)",
          pointerEvents: "none",
        }}
      />
    </Box>
  );
};

export default MetricCard;
