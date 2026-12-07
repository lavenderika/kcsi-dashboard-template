"use client";

import dynamic from "next/dynamic";
import { Avatar, Grid, Stack, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { IconArrowUpLeft } from "@tabler/icons-react";
import DashboardCard from "@/components/shared/DashboardCard";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const TrafficDistribution = () => {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const error = "#fb977d";
  const secondary = "#f8c076";
  const successlight = "#dffff3";

  const options: any = {
    chart: {
      type: "donut",
      fontFamily: "'Plus Jakarta Sans', sans-serif;",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 170,
    },
    colors: [primary, error, secondary],
    plotOptions: {
      pie: {
        donut: { size: "75%", background: "transparent" },
      },
    },
    tooltip: { theme: "light", fillSeriesColor: false },
    stroke: { show: false },
    dataLabels: { enabled: false },
    legend: { show: false },
    responsive: [
      {
        breakpoint: 991,
        options: {
          chart: { width: 120 },
        },
      },
    ],
  };

  const series: any = [5361, 3500, 3319];

  return (
    <DashboardCard title="Traffic Distribution">
      <Grid container spacing={3} sx={{ alignItems: "center" }}>
        <Grid size={{ xs: 12, sm: 7 }}>
          <Typography variant="h3" sx={{ fontWeight: 700 }}>
            $36,358
          </Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 3, mt: 1 }}>
            <Avatar sx={{ bgcolor: successlight, width: 21, height: 21 }}>
              <IconArrowUpLeft color="#4bd08b" size={14} />
            </Avatar>
            <Typography variant="subtitle2" fontWeight={600} color="success.main">
              +9%
            </Typography>
            <Typography variant="subtitle2" color="textSecondary">
              last year
            </Typography>
          </Stack>
          <Stack spacing={1.5}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Avatar
                sx={{
                  width: 9,
                  height: 9,
                  bgcolor: primary,
                  svg: { display: "none" },
                }}
              />
              <Typography variant="subtitle2" color="textSecondary" sx={{ fontSize: 12 }}>
                Oragnic
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Avatar
                sx={{
                  width: 9,
                  height: 9,
                  bgcolor: error,
                  svg: { display: "none" },
                }}
              />
              <Typography variant="subtitle2" color="textSecondary" sx={{ fontSize: 12 }}>
                Refferal
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Avatar
                sx={{
                  width: 9,
                  height: 9,
                  bgcolor: secondary,
                  svg: { display: "none" },
                }}
              />
              <Typography variant="subtitle2" color="textSecondary" sx={{ fontSize: 12 }}>
                Others
              </Typography>
            </Stack>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, sm: 5 }}>
          <Chart options={options} series={series} type="donut" width={"100%"} height={"150px"} />
        </Grid>
      </Grid>
    </DashboardCard>
  );
};

export default TrafficDistribution;
