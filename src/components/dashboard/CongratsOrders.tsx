"use client";
import { Box, Stack, Typography } from "@mui/material";
import { IconBox, IconCircleCheck, IconClockPause } from "@tabler/icons-react";
import DashboardCard from "@/components/shared/DashboardCard";

const statuses = [
  {
    title: "64 new orders",
    subtitle: "Processing",
    color: "#4bd08b",
    bg: "#dffff3",
    icon: IconBox,
  },
  {
    title: "4 orders",
    subtitle: "On hold",
    color: "#f8c076",
    bg: "#fff6ea",
    icon: IconClockPause,
  },
  {
    title: "12 orders",
    subtitle: "Delivered",
    color: "primary.main",
    bg: "primary.light",
    icon: IconCircleCheck,
  },
];

const CongratsOrders = () => {
  return (
    <DashboardCard>
      <Box sx={{ position: "relative", height: "100%", minHeight: 250 }}>
        <Box sx={{ position: "relative", zIndex: 1, maxWidth: { xs: "100%", sm: "58%" } }}>
          <Typography sx={{ fontWeight: 600, fontSize: "18px" }}>Congratulations Mike</Typography>
          <Typography sx={{ color: "text.secondary", fontSize: "14px", mt: 0.5 }}>
            You have done{" "}
            <Box component="span" sx={{ fontWeight: 700, color: "text.primary" }}>
              38%
            </Box>{" "}
            more sales
          </Typography>

          <Stack spacing={2.25} sx={{ mt: 3 }}>
            {statuses.map((item) => {
              const Icon = item.icon;
              return (
                <Stack key={item.title} direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: "50%",
                      bgcolor: item.bg,
                      color: item.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={22} stroke={1.7} />
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 600, fontSize: "15px", lineHeight: 1.25 }}>
                      {item.title}
                    </Typography>
                    <Typography sx={{ color: "text.secondary", fontSize: "13px", lineHeight: 1.3 }}>
                      {item.subtitle}
                    </Typography>
                  </Box>
                </Stack>
              );
            })}
          </Stack>
        </Box>

        <Box
          component="img"
          src="/images/backgrounds/congrats-character.svg"
          alt=""
          sx={{
            position: "absolute",
            right: { xs: -8, sm: -6 },
            bottom: -8,
            width: { xs: 150, sm: 210 },
            height: "auto",
            pointerEvents: "none",
            userSelect: "none",
            borderRadius: "0 !important",
          }}
        />
      </Box>
    </DashboardCard>
  );
};

export default CongratsOrders;
