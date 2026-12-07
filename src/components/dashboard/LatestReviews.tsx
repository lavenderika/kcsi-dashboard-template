"use client";
import {
  Avatar,
  Box,
  Chip,
  Rating,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import DashboardCard from "@/components/shared/DashboardCard";

type Review = {
  product: string;
  image: string;
  customer: string;
  rating: number;
  status: "Approved" | "Pending" | "Rejected";
  date: string;
};

const reviews: Review[] = [
  { product: "iPhone 13 pro max", image: "/images/products/product-1.jpg", customer: "Jenny Wilson", rating: 5, status: "Approved", date: "Apr 14, 2026" },
  { product: "Apple MacBook Pro 13", image: "/images/products/product-2.jpg", customer: "Robert Fox", rating: 4, status: "Pending", date: "Apr 13, 2026" },
  { product: "PlayStation 5 Console", image: "/images/products/product-3.jpg", customer: "Esther Howard", rating: 5, status: "Approved", date: "Apr 11, 2026" },
  { product: "Apple Watch Series 8", image: "/images/products/product-4.jpg", customer: "Cody Fisher", rating: 2, status: "Rejected", date: "Apr 09, 2026" },
];

const statusColor = { Approved: "success", Pending: "warning", Rejected: "error" } as const;

const LatestReviews = () => {
  return (
    <DashboardCard title="Latest reviews" subtitle="Reviewed received across all channels">
      <TableContainer sx={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        <Table sx={{ whiteSpace: "nowrap", minWidth: { xs: 520, sm: 640 } }}>
          <TableHead>
            <TableRow>
              {["Products", "Customer", "Reviews", "Status", "Date"].map((h) => (
                <TableCell key={h}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {h}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {reviews.map((r, i) => (
              <TableRow key={i}>
                <TableCell>
                  <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                    <Avatar src={r.image} variant="rounded" alt={r.product} sx={{ width: 40, height: 40 }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {r.product}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    <Avatar src="/images/profile/user-1.png" alt={r.customer} sx={{ width: 32, height: 32 }} />
                    <Typography variant="subtitle2">{r.customer}</Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Rating value={r.rating} readOnly size="small" />
                </TableCell>
                <TableCell>
                  <Chip
                    label={r.status}
                    color={statusColor[r.status]}
                    size="small"
                    sx={{ color: "#fff", fontWeight: 600 }}
                  />
                </TableCell>
                <TableCell>
                  <Box component="span">
                    <Typography variant="subtitle2" color="textSecondary">
                      {r.date}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </DashboardCard>
  );
};

export default LatestReviews;
