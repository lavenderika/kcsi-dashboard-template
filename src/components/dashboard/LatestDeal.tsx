"use client";
import { Avatar, AvatarGroup, Box, LinearProgress, Stack, Typography } from "@mui/material";
import DashboardCard from "@/components/shared/DashboardCard";

const purchasers = [
  "/images/profile/user-1.png",
  "/images/profile/user-2.png",
  "/images/profile/user-3.png",
  "/images/profile/user-4.png",
  "/images/profile/user-5.png",
];

const LatestDeal = () => {
  return (
    <DashboardCard>
      <Stack sx={{ height: "100%" }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>Latest Deal</Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "13px", mt: 0.25 }}>
              Last 7 days
            </Typography>
          </Box>
          <Box
            component="span"
            sx={{
              bgcolor: "#dffff3",
              color: "#4bd08b",
              border: "1px solid #4bd08b",
              fontSize: "12px",
              fontWeight: 600,
              lineHeight: 1.6,
              px: "8px",
              borderRadius: "36px",
            }}
          >
            86.5%
          </Box>
        </Stack>

        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "baseline", mt: 3 }}
        >
          <Typography sx={{ fontWeight: 700, fontSize: "22px" }}>$98,500</Typography>
          <Typography sx={{ color: "text.secondary", fontSize: "14px" }}>$1,22,900</Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={80}
          sx={{
            mt: 1.25,
            height: 6,
            borderRadius: 6,
            bgcolor: "#f0f5f9",
            "& .MuiLinearProgress-bar": { borderRadius: 6, bgcolor: "primary.main" },
          }}
        />
        <Typography sx={{ mt: 1.25, color: "text.secondary", fontSize: "13px" }}>
          Coupons used: 18/22
        </Typography>

        <Box sx={{ mt: "auto", pt: 3 }}>
          <Typography sx={{ color: "text.secondary", fontSize: "14px", mb: 1.25 }}>
            Recent Purchasers
          </Typography>
          <AvatarGroup
            max={6}
            sx={{
              justifyContent: "flex-end",
              "& .MuiAvatar-root": {
                width: 34,
                height: 34,
                fontSize: 12,
                fontWeight: 600,
                border: "2px solid #fff",
              },
            }}
          >
            {purchasers.map((src) => (
              <Avatar key={src} src={src} alt="Purchaser" />
            ))}
            <Avatar sx={{ bgcolor: "#7C8FAC", color: "#fff" }}>+8</Avatar>
          </AvatarGroup>
        </Box>
      </Stack>
    </DashboardCard>
  );
};

export default LatestDeal;
