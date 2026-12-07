"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@mui/material/styles";
import { Box, MenuItem, Select, Stack, Typography } from "@mui/material";
import DashboardCard from "@/components/shared/DashboardCard";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const months = ["January 2025", "February 2025", "March 2025"];

const TotalOrders = () => {
  const theme = useTheme();
  const [month, setMonth] = useState("March 2025");

  const options: any = {
    chart: {
      type: "area",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#7C8FAC",
      toolbar: { show: false },
      parentHeightOffset: 0,
    },
    colors: ["#7ec8f3", theme.palette.primary.main],
    stroke: { curve: "smooth", width: 3 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 0.4,
        opacityFrom: 0.28,
        opacityTo: 0.02,
        stops: [0, 90, 100],
      },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: {
      borderColor: "#e8eef5",
      strokeDashArray: 4,
      padding: { left: 8, right: 8 },
    },
    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: "#7C8FAC", fontSize: "12px" } },
    },
    yaxis: {
      min: 0,
      max: 32000,
      tickAmount: 4,
      labels: {
        formatter: (value: number) => `${Math.round(value / 1000)}k`,
        style: { colors: "#7C8FAC", fontSize: "12px" },
      },
    },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };

  const series = [
    { name: "Last week", data: [1200, 16800, 14200, 17600, 12800, 19800, 23600] },
    { name: "This week", data: [800, 18200, 12400, 15800, 11200, 21400, 30800] },
  ];

  return (
    <DashboardCard>
      <Stack sx={{ height: "100%" }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start", gap: 2 }}>
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>Total Orders</Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "13px", mt: 0.25 }}>
              Weekly order updates
            </Typography>
          </Box>
          <Select
            size="small"
            value={month}
            onChange={(event) => setMonth(event.target.value)}
            sx={{
              height: 34,
              minWidth: 132,
              borderRadius: "8px",
              fontSize: "13px",
              color: "text.secondary",
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "#e5eaef" },
              "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#c5d0dc" },
            }}
          >
            {months.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </Select>
        </Stack>
        <Box sx={{ flexGrow: 1, mt: 1, minHeight: 230 }}>
          <Chart options={options} series={series} type="area" width={"100%"} height={"100%"} />
        </Box>
      </Stack>
    </DashboardCard>
  );
};

export default TotalOrders;
