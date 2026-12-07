"use client";
import { Box, LinearProgress, Stack, Typography } from "@mui/material";
import DashboardCard from "@/components/shared/DashboardCard";

const locations = [
  { code: "LA", name: "Los Angeles", value: 28 },
  { code: "NY", name: "New York", value: 21 },
  { code: "AT", name: "Atlanta", value: 18 },
  { code: "CA", name: "California", value: 12 },
];

const VisitUSA = () => {
  return (
    <DashboardCard title="Visit From USA" subtitle="Top locations">
      <Stack spacing={2.5}>
        {locations.map((l) => (
          <Box key={l.code}>
            <Stack direction="row" sx={{ justifyContent: "space-between", mb: 0.75 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {l.code}{" "}
                <Box component="span" sx={{ fontWeight: 400, color: "text.secondary" }}>
                  {l.name}
                </Box>
              </Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {l.value}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={(l.value / 28) * 100}
              sx={{ height: 8, borderRadius: 4, bgcolor: "action.hover" }}
            />
          </Box>
        ))}
      </Stack>
    </DashboardCard>
  );
};

export default VisitUSA;
