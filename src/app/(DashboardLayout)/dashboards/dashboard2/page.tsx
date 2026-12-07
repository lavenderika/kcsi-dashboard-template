"use client";

import { Box, Grid } from "@mui/material";
import PageContainer from "@/components/shared/PageContainer";
import WelcomeCard from "@/components/dashboard2/WelcomeCard";
import MetricCard from "@/components/dashboard2/MetricCard";
import ProfitExpenses from "@/components/dashboard2/ProfitExpenses";
import ProductSales from "@/components/dashboard2/ProductSales";
import NewGoals from "@/components/dashboard2/NewGoals";
import TopDeveloper from "@/components/dashboard2/TopDeveloper";
import TrafficDistribution from "@/components/dashboard2/TrafficDistribution";
import EventsCard from "@/components/dashboard2/EventsCard";
import UpcomingSchedules from "@/components/dashboard2/UpcomingSchedules";
import TopEmployees from "@/components/dashboard2/TopEmployees";

export default function Page() {
  return (
    <PageContainer title="eCommerce Dashboard" description="this is eCommerce Dashboard">
      <Box>
        <Grid container spacing={3} sx={{ alignItems: "stretch" }}>
          {/* Row 1: Welcome + Metrics */}
          <Grid size={{ xs: 12, lg: 6 }} sx={{ display: "flex" }}>
            <Box sx={{ width: "100%" }}>
              <WelcomeCard />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 4, lg: 2 }} sx={{ display: "flex" }}>
            <Box sx={{ width: "100%" }}>
              <MetricCard value="2358" change="+23%" label="Sales" icon="sales" />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 4, lg: 2 }} sx={{ display: "flex" }}>
            <Box sx={{ width: "100%" }}>
              <MetricCard value="356" change="+8%" label="Refunds" icon="refunds" />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 4, lg: 2 }} sx={{ display: "flex" }}>
            <Box sx={{ width: "100%" }}>
              <MetricCard
                value="235.8"
                change="-3%"
                label="Earnings"
                icon="earnings"
                changeTone="down"
              />
            </Box>
          </Grid>

          {/* Row 2: Profit & Expenses + Product Sales */}
          <Grid size={{ xs: 12, lg: 8 }} sx={{ display: "flex" }}>
            <Box sx={{ width: "100%" }}>
              <ProfitExpenses />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }} sx={{ display: "flex" }}>
            <Box sx={{ width: "100%" }}>
              <ProductSales />
            </Box>
          </Grid>

          {/* Row 3: New Goals + Top Dev | Traffic | Events */}
          <Grid size={{ xs: 12, md: 4, lg: 3 }}>
            <Grid container spacing={3}>
              <Grid size={12}>
                <NewGoals />
              </Grid>
              <Grid size={12}>
                <TopDeveloper />
              </Grid>
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, md: 8, lg: 6 }} sx={{ display: "flex" }}>
            <Box sx={{ width: "100%" }}>
              <TrafficDistribution />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 4, lg: 3 }} sx={{ display: "flex" }}>
            <Box sx={{ width: "100%" }}>
              <EventsCard />
            </Box>
          </Grid>

          {/* Row 4: Schedules + Employees */}
          <Grid size={{ xs: 12, lg: 4 }} sx={{ display: "flex" }}>
            <Box sx={{ width: "100%" }}>
              <UpcomingSchedules />
            </Box>
          </Grid>
          <Grid size={{ xs: 12, lg: 8 }} sx={{ display: "flex" }}>
            <Box sx={{ width: "100%" }}>
              <TopEmployees />
            </Box>
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
}
