"use client";

import { useState } from "react";
import {
  Avatar,
  AvatarGroup,
  Box,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import DashboardCard from "@/components/shared/DashboardCard";

const meetings = [
  {
    title: "Marketing Meeting",
    time: "08:30 - 10:00",
    color: "primary.main",
    avatars: ["/images/profile/user-2.png", "/images/profile/user-3.png"],
    extra: "+18",
  },
  {
    title: "Applied mathematics",
    time: "10:15 - 11:45",
    color: "#4bd08b",
    avatars: [
      "/images/profile/user-4.png",
      "/images/profile/user-5.png",
      "/images/profile/user-1.png",
    ],
    extra: null,
  },
  {
    title: "SEO Session with Team",
    time: "12:00 - 13:25",
    color: "#fb977d",
    avatars: ["/images/profile/user-3.png", "/images/profile/user-2.png"],
    extra: "+18",
  },
];

const times = ["8:00", "8:30", "9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30"];

const UpcomingSchedules = () => {
  const [tab, setTab] = useState(0);

  return (
    <DashboardCard title="Upcoming Schedules">
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        variant="fullWidth"
        sx={{
          mb: 3,
          minHeight: 40,
          borderBottom: "1px solid",
          borderColor: "divider",
          "& .MuiTabs-indicator": { display: "none" },
          "& .MuiTab-root": {
            minHeight: 40,
            textTransform: "none",
            fontSize: 14,
            borderRadius: "8px",
            color: "text.primary",
          },
          "& .MuiTab-root.Mui-selected": {
            bgcolor: "primary.main",
            color: "#fff",
          },
        }}
      >
        <Tab label="1 to 3" />
        <Tab label="4 to 7" />
        <Tab label="8 to 10" />
      </Tabs>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "56px 1fr",
          gap: 1,
          minHeight: 340,
        }}
      >
        <Stack spacing={4} sx={{ pt: 0.5 }}>
          {times.map((t) => (
            <Typography
              key={t}
              variant="subtitle2"
              color="textSecondary"
              sx={{ fontSize: 12, lineHeight: 1 }}
            >
              {t}
            </Typography>
          ))}
        </Stack>

        <Stack spacing={5} sx={{ pt: 7 }}>
          {meetings.map((m) => (
            <Paper
              key={m.title}
              elevation={0}
              sx={{
                p: 2,
                borderRadius: "18px",
                borderLeft: "5px solid",
                borderColor: m.color,
                bgcolor: "background.paper",
                boxShadow: "0 2px 6px rgba(37,83,185,.1)",
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, fontSize: 16, mb: 1.5 }}>
                {m.title}
              </Typography>
              <Stack direction="row" sx={{ justifyContent: "flex-end", alignItems: "center" }}>
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <AvatarGroup
                    max={3}
                    sx={{
                      flexDirection: "row-reverse",
                      justifyContent: "flex-end",
                      "& .MuiAvatar-root": {
                        width: 28,
                        height: 28,
                        border: "2px solid #F0F5F9",
                        ml: "-8px",
                        boxSizing: "content-box",
                      },
                    }}
                  >
                    {m.avatars.map((src) => (
                      <Avatar key={src} src={src} />
                    ))}
                  </AvatarGroup>
                  {m.extra ? (
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {m.extra}
                    </Typography>
                  ) : null}
                </Stack>
              </Stack>
            </Paper>
          ))}
        </Stack>
      </Box>
    </DashboardCard>
  );
};

export default UpcomingSchedules;
