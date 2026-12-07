"use client";

import { Avatar, Box, IconButton, Stack, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { IconGridDots } from "@tabler/icons-react";
import dynamic from "next/dynamic";
import DashboardCard from "@/components/shared/DashboardCard";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ProductSales = () => {
  const theme = useTheme();
  const primary = theme.palette.primary.main;

  const options: any = {
    chart: {
      type: "area",
      fontFamily: "'Plus Jakarta Sans', sans-serif;",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 240,
      sparkline: { enabled: false },
    },
    colors: [primary],
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 0,
        opacityFrom: 0.35,
        opacityTo: 0.05,
        stops: [0, 100],
      },
    },
    grid: {
      borderColor: "rgba(0,0,0,0.05)",
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
      padding: { top: 0, right: 0, bottom: 0, left: 0 },
    },
    xaxis: {
      categories: ["2016", "2017", "2018", "2019", "2020", "2021", "2022"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { fontSize: "11px", colors: theme.palette.text.secondary } },
    },
    yaxis: { show: false },
    tooltip: { theme: "light" },
  };

  const series: any = [
    {
      name: "Customers",
      data: [22, 35, 28, 48, 40, 55, 62],
    },
  ];

  return (
    <DashboardCard
      title="Product Sales"
      action={
        <IconButton aria-label="more">
          <MoreVertIcon />
        </IconButton>
      }
    >
      <Box sx={{ height: 240 }}>
        <Chart options={options} series={series} type="area" width={"100%"} height={240} />
      </Box>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center", mt: 2 }}>
        <Avatar
          sx={{
            bgcolor: "primary.light",
            color: "primary.main",
            width: 46,
            height: 46,
          }}
        >
          <IconGridDots size={20} />
        </Avatar>
        <Box>
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, mb: "2px", display: "flex", gap: 2, alignItems: "center" }}
          >
            36,436
            <Box
              component="span"
              sx={{
                bgcolor: "#dffff3",
                color: "#4bd08b",
                fontSize: 12,
                px: "7px",
                py: "1px",
                border: "1px solid",
                borderRadius: "36px",
                fontWeight: 600,
              }}
            >
              +23%
            </Box>
          </Typography>
          <Typography variant="subtitle2" color="textSecondary">
            New Customer
          </Typography>
        </Box>
      </Stack>
    </DashboardCard>
  );
};

export default ProductSales;
