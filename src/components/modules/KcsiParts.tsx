"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Avatar,
  Box,
  Chip,
  Fab,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  IconArrowDownRight,
  IconArrowUpLeft,
  IconCurrencyDollar,
} from "@tabler/icons-react";
import DashboardCard from "@/components/shared/DashboardCard";
import BlankCard from "@/components/shared/BlankCard";
import ProfitExpenses from "@/components/dashboard/ProfitExpenses";
import TrafficDistribution from "@/components/dashboard/TrafficDistribution";
import ProductSales from "@/components/dashboard/ProductSales";
import TopPayingClients from "@/components/dashboard/TopPayingClients";
import UpcomingSchedules from "@/components/dashboard/UpcomingSchedules";
import Blog from "@/components/dashboard/Blog";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function KcsiDashboardGrid() {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 8 }}>
        <ProfitExpenses />
      </Grid>
      <Grid size={{ xs: 12, lg: 4 }}>
        <Grid container spacing={3}>
          <Grid size={12}>
            <TrafficDistribution />
          </Grid>
          <Grid size={12}>
            <ProductSales />
          </Grid>
        </Grid>
      </Grid>
      <Grid size={{ xs: 12, lg: 4 }}>
        <UpcomingSchedules />
      </Grid>
      <Grid size={{ xs: 12, lg: 8 }}>
        <TopPayingClients />
      </Grid>
      <Grid size={12}>
        <Blog />
      </Grid>
    </Grid>
  );
}

export function KcsiStatCards() {
  const theme = useTheme();
  const items = [
    {
      title: "Product Sales",
      value: "$6,820",
      change: "+9%",
      up: false,
      color: "error" as const,
    },
    {
      title: "New Customers",
      value: "1,284",
      change: "+12%",
      up: true,
      color: "primary" as const,
    },
    {
      title: "Pending Orders",
      value: "93",
      change: "-3%",
      up: false,
      color: "warning" as const,
    },
  ];

  return (
    <Grid container spacing={3}>
      {items.map((item) => (
        <Grid key={item.title} size={{ xs: 12, sm: 4 }}>
          <DashboardCard
            title={item.title}
            action={
              <Fab
                color={item.color}
                size="medium"
                sx={{ color: "#ffffff", boxShadow: "none" }}
              >
                <IconCurrencyDollar size={24} />
              </Fab>
            }
          >
            <Typography variant="h3" fontWeight={700} sx={{ mt: "-20px" }}>
              {item.value}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ my: 1, alignItems: "center" }}>
              <Avatar
                sx={{
                  bgcolor: item.up ? theme.palette.success.light : "#fdede8",
                  width: 21,
                  height: 21,
                }}
              >
                {item.up ? (
                  <IconArrowUpLeft color="#39B69A" size={18} />
                ) : (
                  <IconArrowDownRight color="#FA896B" size={18} />
                )}
              </Avatar>
              <Typography variant="subtitle2" fontWeight={600}>
                {item.change}
              </Typography>
              <Typography variant="subtitle2" color="textSecondary">
                last year
              </Typography>
            </Stack>
          </DashboardCard>
        </Grid>
      ))}
    </Grid>
  );
}

export function KcsiBarChartCard({ title = "Overview" }: { title?: string }) {
  const theme = useTheme();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const primary = theme.palette.primary.main;
  const secondary = theme.palette.error.main;

  const options: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif;",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 350,
    },
    colors: [primary, secondary],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "42%",
        borderRadius: 6,
      },
    },
    stroke: {
      show: true,
      width: 5,
      lineCap: "butt",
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
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      axisBorder: { show: false },
    },
    tooltip: { theme: "light", fillSeriesColor: false },
  };

  const series = [
    { name: "KCSI", data: [9, 5, 3, 7, 5, 10, 3] },
    { name: "Target", data: [6, 3, 9, 5, 4, 6, 4] },
  ];

  return (
    <DashboardCard title={title}>
      {ready ? (
        <Chart options={options} series={series} type="bar" width={"100%"} height={350} />
      ) : (
        <Box sx={{ height: 350 }} />
      )}
    </DashboardCard>
  );
}

export function KcsiAreaChartCard({ title = "Sales" }: { title?: string }) {
  const theme = useTheme();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const primary = theme.palette.primary.main;

  const options: any = {
    chart: {
      type: "area",
      fontFamily: "'Plus Jakarta Sans', sans-serif;",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      height: 300,
    },
    colors: [primary],
    stroke: { curve: "smooth", width: 2 },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: {
      borderColor: "rgba(0,0,0,0.1)",
      strokeDashArray: 3,
      xaxis: { lines: { show: false } },
    },
    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      axisBorder: { show: false },
    },
    fill: {
      type: "solid",
      opacity: 0.05,
    },
    tooltip: { theme: "light" },
  };

  return (
    <DashboardCard title={title}>
      {ready ? (
        <Chart options={options} series={[{ name: "Sales", data: [25, 66, 20, 40, 12, 58, 20] }]} type="area" width={"100%"} height={300} />
      ) : (
        <Box sx={{ height: 300 }} />
      )}
    </DashboardCard>
  );
}

export function KcsiDonutCard({ title = "Distribution" }: { title?: string }) {
  return (
    <Box>
      <TrafficDistribution />
      {title !== "Traffic Distribution" ? null : null}
    </Box>
  );
}

const rows = [
  { id: "1", name: "Alya Putri", post: "Finance", pname: "KCSI Template", priority: "Low", pbg: "primary.main", budget: "3.9" },
  { id: "2", name: "Bima Santoso", post: "Ops", pname: "Ops Desk", priority: "Medium", pbg: "secondary.main", budget: "24.5" },
  { id: "3", name: "Citra Dewi", post: "Support", pname: "Helpdesk", priority: "High", pbg: "error.main", budget: "12.8" },
  { id: "4", name: "Dimas Pratama", post: "Sales", pname: "Retail", priority: "Critical", pbg: "success.main", budget: "2.4" },
];

export function KcsiTableCard({ title = "Records" }: { title?: string }) {
  return (
    <DashboardCard title={title}>
      <Box sx={{ overflow: "auto" }}>
        <Box sx={{ mt: 2, width: "100%", display: "table", tableLayout: "fixed" }}>
          <Table sx={{ whiteSpace: "nowrap" }}>
            <TableHead>
              <TableRow>
                {["Id", "Assigned", "Name", "Priority", "Budget"].map((h) => (
                  <TableCell key={h} align={h === "Budget" ? "right" : "left"}>
                    <Typography variant="subtitle2" fontWeight={600}>
                      {h}
                    </Typography>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <Typography>{product.id}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight={600}>
                      {product.name}
                    </Typography>
                    <Typography color="textSecondary" fontSize="12px">
                      {product.post}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography color="textSecondary">{product.pname}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      sx={{
                        px: "4px",
                        backgroundColor: product.pbg,
                        color: "#fff",
                      }}
                      size="small"
                      label={product.priority}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Typography variant="h6">${product.budget}k</Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>
    </DashboardCard>
  );
}

export function KcsiProductGrid() {
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Blog />
      </Grid>
    </Grid>
  );
}

export function KcsiBlankCards({ title }: { title: string }) {
  const cards = [
    { t: `${title} A`, d: "Konten lokal dengan layout card KCSI." },
    { t: `${title} B`, d: "Spacing, shadow, dan tipografi disamakan." },
    { t: `${title} C`, d: "Asset & branding milik KCSI Template." },
  ];
  return (
    <Grid container spacing={3}>
      {cards.map((c) => (
        <Grid key={c.t} size={{ xs: 12, md: 4 }}>
          <BlankCard>
            <Box sx={{ p: 3 }}>
              <Typography variant="h5" sx={{ mb: 1 }}>
                {c.t}
              </Typography>
              <Typography color="textSecondary">{c.d}</Typography>
            </Box>
          </BlankCard>
        </Grid>
      ))}
    </Grid>
  );
}
