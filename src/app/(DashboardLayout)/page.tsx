"use client";

import { Box } from '@mui/material'
import PageContainer from '@/components/shared/PageContainer'
import Payments from '@/components/dashboard/Payments'
import ProductsOverview from '@/components/dashboard/ProductsOverview'
import CongratsOrders from '@/components/dashboard/CongratsOrders'
import TotalOrders from '@/components/dashboard/TotalOrders'
import LatestDeal from '@/components/dashboard/LatestDeal'
import Customers from '@/components/dashboard/Customers'
import ProductPaymentsTable from '@/components/dashboard/ProductPaymentsTable'
import LatestReviews from '@/components/dashboard/LatestReviews'

const cell = {
  minWidth: 0,
  height: '100%',
  display: 'flex',
  '& > *': { flex: 1, minWidth: 0 },
}

const Dashboard = () => {
  return (
    <PageContainer title="Dashboard" description="this is Dashboard">
      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          alignItems: 'stretch',
          gridTemplateColumns: {
            xs: '1fr',
            md: '1fr 1fr',
            lg: 'minmax(220px, 3fr) minmax(360px, 6fr) minmax(220px, 3fr)',
          },
        }}
      >
        <Box sx={{ ...cell, gridColumn: { lg: '1' }, gridRow: { lg: '1' } }}>
          <Payments />
        </Box>
        <Box sx={{ ...cell, gridColumn: { lg: '2' }, gridRow: { lg: '1' } }}>
          <CongratsOrders />
        </Box>
        <Box sx={{ ...cell, gridColumn: { lg: '3' }, gridRow: { lg: '1' } }}>
          <LatestDeal />
        </Box>
        <Box sx={{ ...cell, gridColumn: { lg: '1' }, gridRow: { lg: '2' } }}>
          <ProductsOverview />
        </Box>
        <Box sx={{ ...cell, gridColumn: { lg: '2' }, gridRow: { lg: '2' } }}>
          <TotalOrders />
        </Box>
        <Box sx={{ ...cell, gridColumn: { lg: '3' }, gridRow: { lg: '2' } }}>
          <Customers />
        </Box>
        <Box sx={{ gridColumn: '1 / -1' }}>
          <ProductPaymentsTable />
        </Box>
        <Box sx={{ gridColumn: '1 / -1' }}>
          <LatestReviews />
        </Box>
      </Box>
    </PageContainer>
  )
}

export default Dashboard
