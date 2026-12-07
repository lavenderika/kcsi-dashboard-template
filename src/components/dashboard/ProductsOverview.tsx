"use client";
import dynamic from "next/dynamic";
import { useTheme } from "@mui/material/styles";
import { Box, Stack, Typography } from "@mui/material";
import DashboardCard from "@/components/shared/DashboardCard";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ProductsOverview = () => {
  const theme = useTheme();

  const options: any = {
    chart: {
      type: "donut",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      toolbar: { show: false },
    },
    labels: ["Other", "Products"],
    colors: ["#fb977d", theme.palette.primary.main],
    stroke: { width: 0 },
    dataLabels: { enabled: false },
    legend: { show: false },
    plotOptions: {
      pie: {
        startAngle: -40,
        endAngle: 320,
        donut: { size: "74%" },
      },
    },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };

  return (
    <DashboardCard>
      <Stack sx={{ height: "100%" }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>Products</Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "13px", mt: 0.25 }}>
              Last 7 days
            </Typography>
          </Box>
          <Box sx={{ textAlign: "right" }}>
            <Typography sx={{ fontWeight: 700, fontSize: "22px", lineHeight: 1.2 }}>432</Typography>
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

        <Box sx={{ display: "flex", justifyContent: "center", my: 1 }}>
          <Chart options={options} series={[22, 78]} type="donut" width={190} height={190} />
        </Box>

        <Typography sx={{ mt: "auto", textAlign: "center", color: "text.secondary", fontSize: "14px" }}>
          <Box component="span" sx={{ fontWeight: 700, color: "text.primary" }}>
            $18k
          </Box>{" "}
          Profit more than month
        </Typography>
      </Stack>
    </DashboardCard>
  );
};

export default ProductsOverview;
