"use client";
import dynamic from "next/dynamic";
import { useTheme } from "@mui/material/styles";
import { Box, Stack, Typography } from "@mui/material";
import DashboardCard from "@/components/shared/DashboardCard";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Customers = () => {
  const theme = useTheme();

  const options: any = {
    chart: {
      type: "area",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      toolbar: { show: false },
      sparkline: { enabled: true },
    },
    colors: [theme.palette.primary.main],
    stroke: { curve: "smooth", width: 3 },
    fill: {
      type: "gradient",
      gradient: { opacityFrom: 0.2, opacityTo: 0, stops: [0, 100] },
    },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const series = [{ name: "Customers", data: [18, 46, 62, 38, 28, 52, 34, 22, 36] }];

  const rows = [
    { label: "April 07 - April 14", value: "6,380" },
    { label: "Last Week", value: "4,298" },
  ];

  return (
    <DashboardCard>
      <Stack sx={{ height: "100%" }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>Customers</Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "13px", mt: 0.25 }}>
              Last 7 days
            </Typography>
          </Box>
          <Box sx={{ textAlign: "right" }}>
            <Typography sx={{ fontWeight: 700, fontSize: "22px", lineHeight: 1.2 }}>6,380</Typography>
            <Box
              component="span"
              sx={{
                display: "inline-block",
                mt: 0.5,
                bgcolor: "#dffff3",
                color: "#4bd08b",
                border: "1px solid #4bd08b",
                fontSize: "12px",
                fontWeight: 600,
                lineHeight: 1.6,
                px: "7px",
                borderRadius: "36px",
              }}
            >
              +26.5%
            </Box>
          </Box>
        </Stack>

        <Box sx={{ my: 2 }}>
          <Chart options={options} series={series} type="area" width={"100%"} height={120} />
        </Box>

        <Stack spacing={1} sx={{ mt: "auto" }}>
          {rows.map((row) => (
            <Stack key={row.label} direction="row" sx={{ justifyContent: "space-between" }}>
              <Typography sx={{ color: "text.secondary", fontSize: "13px" }}>{row.label}</Typography>
              <Typography sx={{ fontWeight: 600, fontSize: "14px" }}>{row.value}</Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </DashboardCard>
  );
};

export default Customers;
