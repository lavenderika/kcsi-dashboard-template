"use client";

import React from "react";
import {
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  IconGridDots,
  IconClockHour4,
  IconCreditCard,
} from "@tabler/icons-react";
import dynamic from "next/dynamic";
import DashboardCard from "@/components/shared/DashboardCard";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ProfitExpenses = () => {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const secondary = "#fb977d";
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const options: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif;",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 300,
      stacked: true,
    },
    colors: [primary, secondary],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "42%",
        borderRadius: 6,
        borderRadiusApplication: "end",
        borderRadiusWhenStacked: "all",
      },
    },
    stroke: { show: false },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: {
      borderColor: "rgba(0,0,0,0.05)",
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
      padding: { top: 0, right: 0, bottom: 0, left: 0 },
    },
    yaxis: {
      min: 0,
      max: 100,
      tickAmount: 4,
      labels: {
        style: { colors: theme.palette.text.secondary, fontSize: "12px" },
      },
    },
    xaxis: {
      categories: ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: theme.palette.text.secondary, fontSize: "12px" },
      },
    },
    tooltip: {
      theme: theme.palette.mode === "dark" ? "dark" : "light",
      fillSeriesColor: false,
    },
  };

  const series: any = [
    { name: "Profit", data: [52, 48, 55, 42, 58, 50, 60] },
    { name: "Expenses", data: [28, 32, 25, 35, 22, 30, 28] },
  ];

  const stats = [
    {
      title: "$63,489.50",
      subtitle: "Earning this year",
      icon: <IconGridDots size={20} />,
      color: "#fb977d",
      bgcolor: "#ffede9",
      badge: null as string | null,
    },
    {
      title: "$48,820.00",
      subtitle: "Profit this year",
      icon: <IconClockHour4 size={20} />,
      color: "#46caeb",
      bgcolor: "#e1f5fa",
      badge: "+23%",
    },
    {
      title: "$103,582.50",
      subtitle: "Overall earnings",
      icon: <IconCreditCard size={20} />,
      color: "#707a82",
      bgcolor: "#e7ecf0",
      badge: null as string | null,
    },
  ];

  return (
    <DashboardCard
      title="Profit & Expenses"
      action={
        <>
          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} aria-label="more">
            <MoreVertIcon />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
            <MenuItem onClick={() => setAnchorEl(null)}>Action</MenuItem>
            <MenuItem onClick={() => setAnchorEl(null)}>Another Action</MenuItem>
          </Menu>
        </>
      }
    >
      <Grid container spacing={3} sx={{ alignItems: "center" }}>
        <Grid size={{ xs: 12, sm: 7 }}>
          <Box className="rounded-bars" sx={{ height: 300 }}>
            <Chart options={options} series={series} type="bar" width={"100%"} height={300} />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 5 }}>
          <Stack spacing={3} sx={{ my: { xs: 0, sm: 5 } }}>
            {stats.map((item) => (
              <Stack
                key={item.subtitle}
                direction="row"
                spacing={2}
                sx={{ justifyContent: "space-between", alignItems: "center" }}
              >
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Avatar
                    sx={{
                      bgcolor: item.bgcolor,
                      color: item.color,
                      width: 46,
                      height: 46,
                    }}
                  >
                    {item.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: "4px" }}>
                      {item.title}
                    </Typography>
                    <Typography variant="subtitle2" color="textSecondary">
                      {item.subtitle}
                    </Typography>
                  </Box>
                </Stack>
                {item.badge ? (
                  <Typography
                    variant="subtitle2"
                    sx={{ ml: 1, fontSize: 12, color: "#4bd08b", fontWeight: 600 }}
                  >
                    {item.badge}
                  </Typography>
                ) : null}
              </Stack>
            ))}
          </Stack>
          <Button
            variant="contained"
            color="primary"
            sx={{ boxShadow: "none", borderRadius: "25px", mt: 1 }}
          >
            View Full Report
          </Button>
        </Grid>
      </Grid>
    </DashboardCard>
  );
};

export default ProfitExpenses;
