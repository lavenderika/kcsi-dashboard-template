"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  CardContent,
  FormControl,
  Grid,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  IconArrowUpLeft,
  IconCircle,
  IconGridDots,
  IconShoppingCart,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

function PageHeader() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        flexDirection: { xs: "column", sm: "row" },
        gap: 1.5,
        bgcolor: "background.paper",
        borderRadius: "81px",
        px: { xs: 2.5, sm: 3.125 },
        pt: 3.75,
        pb: 2.5,
        mb: 3.75,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 0 }}>
        Charts
      </Typography>
      <Breadcrumbs
        aria-label="breadcrumb"
        separator={
          <IconCircle
            size={5}
            fill="currentColor"
            style={{ opacity: 0.6, margin: "0 5px" }}
          />
        }
        sx={{
          ml: { xs: "auto", sm: 0 },
          "& .MuiBreadcrumbs-ol": {
            alignItems: "center",
            justifyContent: "flex-end",
          },
          "& .MuiTypography-root": { fontSize: "0.875rem" },
        }}
      >
        <Typography
          component={Link}
          href="/"
          color="textPrimary"
          sx={{ textDecoration: "none" }}
        >
          Home
        </Typography>
        <Typography color="textPrimary">Charts</Typography>
      </Breadcrumbs>
    </Box>
  );
}

function FollowersCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const primarylight = theme.palette.primary.light;

  const options: any = {
    chart: {
      type: "area",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 80,
      sparkline: { enabled: true },
    },
    colors: [primary],
    stroke: { curve: "smooth", width: 2 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 0,
        opacityFrom: 0.4,
        opacityTo: 0.05,
        stops: [20, 100],
        colorStops: [
          { offset: 0, color: primary, opacity: 0.35 },
          { offset: 100, color: primarylight, opacity: 0.05 },
        ],
      },
    },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
    markers: { size: 0 },
  };
  const series = [{ name: "Followers", data: [25, 66, 20, 40, 12, 58, 20] }];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          2,545
        </Typography>
        <Stack
          direction="row"
          spacing={1}
          sx={{ justifyContent: "space-between", alignItems: "center", mt: 1, mb: 2 }}
        >
          <Typography variant="subtitle2" color="textSecondary">
            Followers
          </Typography>
          <Typography variant="subtitle2" color="success.main">
            +1.20%
          </Typography>
        </Stack>
        <Box sx={{ height: 80 }}>
          <Chart options={options} series={series} type="area" width={"100%"} height={80} />
        </Box>
      </CardContent>
    </BlankCard>
  );
}

function ViewsCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const greylight = theme.palette.grey[300];

  const options: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 80,
      sparkline: { enabled: true },
    },
    colors: [greylight, greylight, primary, greylight, greylight, greylight],
    plotOptions: {
      bar: {
        columnWidth: "50%",
        borderRadius: 4,
        distributed: true,
      },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const series = [{ name: "Views", data: [20, 15, 30, 25, 10, 18] }];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          15,480
        </Typography>
        <Stack
          direction="row"
          spacing={1}
          sx={{ justifyContent: "space-between", alignItems: "center", mt: 1, mb: 2 }}
        >
          <Typography variant="subtitle2" color="textSecondary">
            Views
          </Typography>
          <Typography variant="subtitle2" color="error.main">
            -4.150%
          </Typography>
        </Stack>
        <Box sx={{ height: 80 }}>
          <Chart options={options} series={series} type="bar" width={"100%"} height={80} />
        </Box>
      </CardContent>
    </BlankCard>
  );
}

function EarnedCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;

  const options: any = {
    chart: {
      type: "line",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 80,
      sparkline: { enabled: true },
    },
    colors: [primary],
    stroke: { curve: "smooth", width: 2 },
    markers: { size: 0 },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const series = [{ name: "Earned", data: [5, 15, 10, 20, 12, 18, 8, 25] }];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          2,545
        </Typography>
        <Stack
          direction="row"
          spacing={1}
          sx={{ justifyContent: "space-between", alignItems: "center", mt: 1, mb: 2 }}
        >
          <Typography variant="subtitle2" color="textSecondary">
            Earned
          </Typography>
          <Typography variant="subtitle2" color="success.main">
            +1.20%
          </Typography>
        </Stack>
        <Box sx={{ height: 80 }}>
          <Chart options={options} series={series} type="line" width={"100%"} height={80} />
        </Box>
      </CardContent>
    </BlankCard>
  );
}

function SalesCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const primarylight = theme.palette.primary.light;

  const options: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 55,
      sparkline: { enabled: true },
    },
    colors: [primary],
    plotOptions: {
      bar: {
        columnWidth: "55%",
        borderRadius: 3,
      },
    },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const series = [{ name: "Sales", data: [6, 10, 8, 12, 7, 14, 9] }];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center", mb: 2 }}>
          <Avatar
            sx={{
              bgcolor: primarylight,
              width: 40,
              height: 40,
              borderRadius: "18px",
            }}
          >
            <IconShoppingCart size={22} color={primary} />
          </Avatar>
        </Stack>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          $16.5k
        </Typography>
        <Typography variant="subtitle2" color="textSecondary" sx={{ mt: 0.5, mb: 1 }}>
          Sales
        </Typography>
        <Box sx={{ height: 55, mt: 1 }}>
          <Chart options={options} series={series} type="bar" width={"100%"} height={55} />
        </Box>
      </CardContent>
    </BlankCard>
  );
}

function CurrentValueCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const primarylight = theme.palette.primary.light;
  const greylight = theme.palette.grey[300];

  const incomeOptions: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      toolbar: { show: false },
      sparkline: { enabled: true },
    },
    colors: [primary, greylight, greylight, greylight, greylight, greylight],
    plotOptions: {
      bar: {
        columnWidth: "55%",
        borderRadius: 6,
        distributed: true,
      },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const incomeSeries = [{ name: "Income", data: [28, 18, 22, 16, 20, 14] }];

  const expenseOptions: any = {
    ...incomeOptions,
    colors: [greylight, greylight, greylight, greylight, greylight, greylight],
  };
  const expenseSeries = [{ name: "Expense", data: [18, 14, 20, 12, 16, 10] }];

  const yearOptions: any = {
    chart: {
      type: "donut",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      toolbar: { show: false },
    },
    colors: [primary, primarylight],
    labels: ["Profit", "Loss"],
    plotOptions: {
      pie: {
        startAngle: -90,
        endAngle: 90,
        donut: {
          size: "78%",
          labels: {
            show: false,
          },
        },
      },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    stroke: { show: false },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light", fillSeriesColor: false },
  };
  const yearSeries = [70, 30];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center", mb: 3 }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Current Value
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button variant="contained" size="small" color="primary">
              Buy
            </Button>
            <Button
              variant="outlined"
              size="small"
              color="primary"
              sx={{
                "&:hover": { bgcolor: "primary.main", color: "white" },
              }}
            >
              Sell
            </Button>
          </Stack>
        </Stack>

        <Grid container spacing={3} sx={{ mt: 0 }}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              $25,260
            </Typography>
            <Typography variant="subtitle2" color="success.main" sx={{ mt: 0.5, mb: 2 }}>
              +1.25%
            </Typography>
            <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 1 }}>
              Income
            </Typography>
            <Box className="rounded-bars" sx={{ height: 100 }}>
              <Chart options={incomeOptions} series={incomeSeries} type="bar" width={"100%"} height={100} />
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              $12,260
            </Typography>
            <Typography variant="subtitle2" color="success.main" sx={{ mt: 0.5, mb: 2 }}>
              +4.25%
            </Typography>
            <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 1 }}>
              Expance
            </Typography>
            <Box className="rounded-bars" sx={{ height: 100 }}>
              <Chart options={expenseOptions} series={expenseSeries} type="bar" width={"100%"} height={100} />
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              $98,260
            </Typography>
            <Typography variant="subtitle2" color="textSecondary" sx={{ mt: 0.5, mb: 1 }}>
              Current Year
            </Typography>
            <Box sx={{ mt: 1, height: 140, display: "relative" }}>
              <Chart options={yearOptions} series={yearSeries} type="donut" width={"100%"} height={180} />
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </BlankCard>
  );
}

function YearlyBreakupCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const primarylight = theme.palette.primary.light;
  const successlight = theme.palette.success.light;

  const options: any = {
    chart: {
      type: "donut",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 155,
    },
    colors: [primary, primarylight],
    plotOptions: {
      pie: {
        startAngle: 0,
        endAngle: 360,
        donut: { size: "75%", background: "transparent" },
      },
    },
    tooltip: {
      theme: theme.palette.mode === "dark" ? "dark" : "light",
      fillSeriesColor: false,
    },
    stroke: { show: false },
    dataLabels: { enabled: false },
    legend: { show: false },
    responsive: [
      {
        breakpoint: 991,
        options: { chart: { width: 120 } },
      },
    ],
  };
  const series = [38, 40];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 7, sm: 7 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
              Yearly Breakup
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              $36,358
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{ mt: 1, alignItems: "center" }}
            >
              <Avatar sx={{ bgcolor: successlight, width: 27, height: 27 }}>
                <IconArrowUpLeft color="#39B69A" size={18} />
              </Avatar>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                +9%
              </Typography>
              <Typography variant="subtitle2" color="textSecondary">
                last year
              </Typography>
            </Stack>
            <Stack direction="row" spacing={3} sx={{ mt: 5 }}>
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
                  2023
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Avatar
                  sx={{
                    width: 9,
                    height: 9,
                    bgcolor: primarylight,
                    svg: { display: "none" },
                  }}
                />
                <Typography variant="subtitle2" color="textSecondary" sx={{ fontSize: 12 }}>
                  2022
                </Typography>
              </Stack>
            </Stack>
          </Grid>
          <Grid size={{ xs: 5, sm: 5 }}>
            <Chart options={options} series={series} type="donut" width={"100%"} height={150} />
          </Grid>
        </Grid>
      </CardContent>
    </BlankCard>
  );
}

function YearlySalesCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const primarylight = theme.palette.primary.light;
  const greylight = theme.palette.grey[100];

  const options: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 310,
    },
    colors: [primarylight, primarylight, primarylight, primarylight, primarylight, primary],
    plotOptions: {
      bar: {
        borderRadius: 5,
        columnWidth: "45%",
        distributed: true,
        endingShape: "rounded",
      },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: {
      show: false,
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: { show: false },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const series = [{ name: "", data: [20, 15, 30, 25, 28, 35] }];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          Yearly Sales
        </Typography>
        <Box className="rounded-bars" sx={{ height: 310 }}>
          <Chart options={options} series={series} type="bar" width={"100%"} height={310} />
        </Box>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", mt: 2 }}
        >
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                bgcolor: "primary.light",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
              }}
            >
              <IconGridDots size={18} color={primary} />
            </Box>
            <Box>
              <Typography variant="subtitle2" color="textSecondary">
                Salary
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                $36,358
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                bgcolor: greylight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
              }}
            >
              <IconGridDots size={18} color={theme.palette.grey[500]} />
            </Box>
            <Box>
              <Typography variant="subtitle2" color="textSecondary">
                Expance
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                $5,296
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </CardContent>
    </BlankCard>
  );
}

function RevenueUpdatesCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const greylight = theme.palette.grey[300];

  const options: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      stacked: true,
      height: 335,
    },
    colors: [primary, greylight],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "30%",
        borderRadius: [6],
        borderRadiusApplication: "end",
        borderRadiusWhenStacked: "all",
      },
    },
    stroke: {
      show: false,
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: {
      borderColor: "rgba(0,0,0,0.1)",
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
    },
    yaxis: { show: false },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const series = [
    { name: "Footware", data: [40, 35, 55, 40, 45, 35, 50] },
    { name: "Fashionware", data: [35, 40, 30, 45, 35, 40, 30] },
  ];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", mb: 3, alignItems: "center" }}>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Revenue Updates
          </Typography>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ justifyContent: "center", mb: 2 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Box sx={{ width: 8, height: 8, bgcolor: primary, borderRadius: "100%" }} />
            <Typography variant="subtitle2" color="textSecondary">
              Footware
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "secondary.main", borderRadius: "100%" }} />
            <Typography variant="subtitle2" color="textSecondary">
              Fashionware
            </Typography>
          </Stack>
        </Stack>
        <Box className="rounded-bars" sx={{ height: 335 }}>
          <Chart options={options} series={series} type="bar" width={"100%"} height={335} />
        </Box>
      </CardContent>
    </BlankCard>
  );
}

function MonthlyEarningsCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const primarylight = theme.palette.primary.light;
  const successlight = theme.palette.success.light;

  const options: any = {
    chart: {
      type: "area",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 60,
      sparkline: { enabled: true },
      group: "sparklines",
    },
    stroke: { curve: "smooth", width: 2 },
    fill: {
      colors: [primary],
      type: "solid",
      opacity: 0.05,
    },
    markers: { size: 0 },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
    colors: [primary],
  };
  const series = [{ name: "Earnings", data: [25, 66, 20, 40, 12, 58, 20] }];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Monthly Earnings
            </Typography>
          </Box>
          <Avatar
            sx={{
              bgcolor: primarylight,
              width: 48,
              height: 48,
              borderRadius: "18px",
            }}
          >
            <IconShoppingCart size={22} color={primary} />
          </Avatar>
        </Stack>
        <Typography variant="h4" sx={{ fontWeight: 700, mt: 3 }}>
          $6,820
        </Typography>
        <Stack direction="row" spacing={1} sx={{ my: 1, alignItems: "center" }}>
          <Avatar sx={{ bgcolor: successlight, width: 24, height: 24 }}>
            <IconArrowUpLeft color="#39B69A" size={16} />
          </Avatar>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            +9%
          </Typography>
          <Typography variant="subtitle2" color="textSecondary">
            last year
          </Typography>
        </Stack>
      </CardContent>
      <Box sx={{ height: 60 }}>
        <Chart options={options} series={series} type="area" width={"100%"} height={60} />
      </Box>
    </BlankCard>
  );
}

function PageImpressionsCard() {
  const theme = useTheme();
  const greylight = theme.palette.grey[300];
  const successlight = theme.palette.success.light;

  const options: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      toolbar: { show: false },
      sparkline: { enabled: true },
    },
    colors: [greylight],
    plotOptions: {
      bar: {
        columnWidth: "50%",
        borderRadius: 4,
      },
    },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const series = [{ name: "Impressions", data: [20, 15, 30, 25, 10, 18, 22] }];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          Page Impressions
        </Typography>
        <Grid container spacing={2} sx={{ alignItems: "center" }}>
          <Grid size={{ xs: 7 }}>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              $456,120
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1, alignItems: "center" }}>
              <Avatar sx={{ bgcolor: successlight, width: 20, height: 20 }}>
                <IconArrowUpLeft color="#39B69A" size={14} />
              </Avatar>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                +7%
              </Typography>
            </Stack>
            <Typography variant="subtitle2" color="textSecondary" sx={{ mt: 0.5, fontSize: 12 }}>
              last year
            </Typography>
          </Grid>
          <Grid size={{ xs: 5 }}>
            <Box sx={{ height: 80 }}>
              <Chart options={options} series={series} type="bar" width={"100%"} height={80} />
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </BlankCard>
  );
}

function SalesOverviewCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const primarylight = theme.palette.primary.light;
  const greylight = theme.palette.grey[100];
  const secondary = theme.palette.secondary.main;

  const options: any = {
    chart: {
      type: "donut",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
    },
    colors: [primary, primarylight],
    labels: ["Profit", "Expense"],
    plotOptions: {
      pie: {
        donut: {
          size: "78%",
          labels: {
            show: true,
            name: { show: false },
            value: {
              show: true,
              fontSize: "20px",
              fontWeight: 700,
              color: theme.palette.text.primary,
              formatter: () => "$500,458",
            },
            total: {
              show: true,
              showAlways: true,
              label: "",
              fontSize: "20px",
              fontWeight: 700,
              color: theme.palette.text.primary,
              formatter: () => "$500,458",
            },
          },
        },
      },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    stroke: { show: false },
    tooltip: {
      theme: theme.palette.mode === "dark" ? "dark" : "light",
      fillSeriesColor: false,
    },
  };
  const series = [55, 45];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          Sales Overview
        </Typography>
        <Box sx={{ height: 255, mt: 3 }}>
          <Chart options={options} series={series} type="donut" width={"100%"} height={255} />
        </Box>
        <Stack direction="row" sx={{ justifyContent: "space-between", mt: 7 }}>
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                bgcolor: "primary.light",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
              }}
            >
              <IconGridDots size={18} color={primary} />
            </Box>
            <Box>
              <Typography variant="subtitle2" color="textSecondary">
                Profit
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                $23,450
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                bgcolor: greylight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
              }}
            >
              <IconGridDots size={18} color={secondary} />
            </Box>
            <Box>
              <Typography variant="subtitle2" color="textSecondary">
                Expance
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                $23,450
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </CardContent>
    </BlankCard>
  );
}

function MostVisitedCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const secondary = theme.palette.secondary.main;
  const [month, setMonth] = useState("1");

  const monthOptions: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 310,
    },
    colors: [primary, secondary],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "42%",
        borderRadius: 6,
        borderRadiusApplication: "end",
      },
    },
    stroke: {
      show: true,
      width: 5,
      colors: ["transparent"],
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: {
      borderColor: "rgba(0,0,0,0.1)",
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
    },
    yaxis: { tickAmount: 4 },
    xaxis: {
      categories: ["16/08", "17/08", "18/08", "19/08", "20/08", "21/08", "22/08"],
      axisBorder: { show: false },
    },
    tooltip: {
      theme: theme.palette.mode === "dark" ? "dark" : "light",
      fillSeriesColor: false,
    },
  };
  const monthSeries = [
    { name: "San Francisco", data: [44, 55, 41, 67, 22, 43, 21] },
    { name: "Diego", data: [38, 42, 35, 48, 28, 36, 25] },
  ];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", mb: 3, alignItems: "center" }}>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Most Visited
          </Typography>
          <FormControl size="small" sx={{ minWidth: 140 }}>
            <Select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              displayEmpty
            >
              <MenuItem value="1">March 2023</MenuItem>
              <MenuItem value="2">April 2023</MenuItem>
              <MenuItem value="3">May 2023</MenuItem>
            </Select>
          </FormControl>
        </Stack>
        <Stack direction="row" spacing={2} sx={{ justifyContent: "center", mb: 2 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Box sx={{ width: 8, height: 8, bgcolor: primary, borderRadius: "100%" }} />
            <Typography variant="subtitle2" color="textSecondary">
              San Francisco
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Box sx={{ width: 8, height: 8, bgcolor: secondary, borderRadius: "100%" }} />
            <Typography variant="subtitle2" color="textSecondary">
              Diego
            </Typography>
          </Stack>
        </Stack>
        <Box className="rounded-bars" sx={{ height: 310 }}>
          <Chart options={monthOptions} series={monthSeries} type="bar" width={"100%"} height={310} />
        </Box>
      </CardContent>
    </BlankCard>
  );
}

function CustomersCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const successlight = theme.palette.success.light;

  const options: any = {
    chart: {
      type: "area",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      toolbar: { show: false },
      sparkline: { enabled: true },
    },
    colors: [primary],
    stroke: { curve: "smooth", width: 2 },
    fill: {
      type: "gradient",
      gradient: { opacityFrom: 0.2, opacityTo: 0, stops: [0, 100] },
    },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const series = [{ name: "Customers", data: [18, 46, 62, 38, 28, 52, 34] }];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Customers
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 1, mb: 1, alignItems: "center" }}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            36,358
          </Typography>
          <Avatar sx={{ bgcolor: successlight, width: 24, height: 24 }}>
            <IconArrowUpLeft color="#39B69A" size={16} />
          </Avatar>
          <Typography variant="subtitle2" color="success.main" sx={{ fontWeight: 600 }}>
            +9%
          </Typography>
        </Stack>
        <Box sx={{ height: 70 }}>
          <Chart options={options} series={series} type="area" width={"100%"} height={70} />
        </Box>
      </CardContent>
    </BlankCard>
  );
}

function ProjectsCard() {
  const theme = useTheme();
  const error = theme.palette.error.main;
  const errorlight = theme.palette.error.light;

  const options: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      toolbar: { show: false },
      sparkline: { enabled: true },
    },
    colors: [error],
    plotOptions: {
      bar: {
        columnWidth: "50%",
        borderRadius: 3,
      },
    },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const series = [{ name: "Projects", data: [20, 15, 30, 25, 10, 18, 22] }];

  return (
    <BlankCard>
      <CardContent sx={{ p: "30px !important" }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Projects
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 1, mb: 1, alignItems: "center" }}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            78,298
          </Typography>
          <Avatar sx={{ bgcolor: errorlight, width: 24, height: 24 }}>
            <IconArrowUpLeft color="#FA896B" size={16} />
          </Avatar>
          <Typography variant="subtitle2" color="error.main" sx={{ fontWeight: 600 }}>
            +7%
          </Typography>
        </Stack>
        <Box sx={{ height: 70 }}>
          <Chart options={options} series={series} type="bar" width={"100%"} height={70} />
        </Box>
      </CardContent>
    </BlankCard>
  );
}

export default function ChartsWidgetsApp() {
  return (
    <Box>
      <PageHeader />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <FollowersCard />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <ViewsCard />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <EarnedCard />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <SalesCard />
        </Grid>

        <Grid size={12}>
          <CurrentValueCard />
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <YearlyBreakupCard />
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <YearlySalesCard />
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <RevenueUpdatesCard />
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <MonthlyEarningsCard />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <PageImpressionsCard />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <MostVisitedCard />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Grid container spacing={3}>
                <Grid size={12}>
                  <CustomersCard />
                </Grid>
                <Grid size={12}>
                  <ProjectsCard />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <SalesOverviewCard />
        </Grid>
      </Grid>
    </Box>
  );
}
