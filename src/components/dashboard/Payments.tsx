"use client";
import dynamic from "next/dynamic";
import { useTheme } from "@mui/material/styles";
import { Box, Radio, Stack, Typography } from "@mui/material";
import DashboardCard from "@/components/shared/DashboardCard";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Payments = () => {
  const theme = useTheme();
  const primary = theme.palette.primary.main;
  const soft = "#b9daf3";

  const options: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      sparkline: { enabled: false },
      parentHeightOffset: 0,
    },
    colors: [soft, soft, soft, primary, soft, soft, soft],
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: "42%",
        distributed: true,
      },
    },
    legend: { show: false },
    dataLabels: { enabled: false },
    grid: { show: false, padding: { left: 0, right: 0, top: 0, bottom: 0 } },
    xaxis: {
      categories: ["M", "T", "W", "T", "F", "S", "S"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: "#7C8FAC", fontSize: "12px", fontWeight: 500 },
      },
    },
    yaxis: { show: false },
    tooltip: { theme: theme.palette.mode === "dark" ? "dark" : "light" },
  };
  const series = [{ name: "Payments", data: [28, 46, 34, 78, 40, 58, 32] }];

  const methods = [
    { label: "Paypal", value: "52%", checked: true },
    { label: "Credit Card", value: "48%", checked: false },
  ];

  return (
    <DashboardCard>
      <Stack sx={{ height: "100%" }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
          <Box>
            <Typography sx={{ fontWeight: 600, fontSize: "16px" }}>Payments</Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "13px", mt: 0.25 }}>
              Last 7 days
            </Typography>
          </Box>
          <Box sx={{ textAlign: "right" }}>
            <Typography sx={{ fontWeight: 700, fontSize: "22px", lineHeight: 1.2 }}>
              12,389
            </Typography>
            <Box
              component="span"
              sx={{
                display: "inline-block",
                mt: 0.5,
                bgcolor: "#fff6ea",
                color: "#fb977d",
                border: "1px solid #fb977d",
                fontSize: "12px",
                fontWeight: 600,
                lineHeight: 1.6,
                px: "7px",
                borderRadius: "36px",
              }}
            >
              -3.08%
            </Box>
          </Box>
        </Stack>

        <Box className="rounded-bars" sx={{ mt: 1, mx: -0.5 }}>
          <Chart options={options} series={series} type="bar" width={"100%"} height={148} />
        </Box>

        <Stack spacing={0.5} sx={{ mt: "auto", pt: 1 }}>
          {methods.map((method) => (
            <Stack
              key={method.label}
              direction="row"
              sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                <Radio
                  checked={method.checked}
                  size="small"
                  tabIndex={-1}
                  sx={{ p: 0.5, color: "#c5d0dc", "&.Mui-checked": { color: primary } }}
                />
                <Typography sx={{ fontSize: "14px", color: "text.secondary" }}>
                  {method.label}
                </Typography>
              </Stack>
              <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>{method.value}</Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </DashboardCard>
  );
};

export default Payments;
