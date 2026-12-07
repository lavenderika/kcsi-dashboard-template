"use client";
import {
  Avatar,
  Box,
  Chip,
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

type Row = {
  name: string;
  category: string;
  image: string;
  payment: string;
  status: "Completed" | "Pending" | "Cancel";
};

const rows: Row[] = [
  { name: "iPhone 13 pro max-Pacific Blue-128GB storage", category: "Mobile", image: "/images/products/product-1.jpg", payment: "$180", status: "Completed" },
  { name: 'Apple MacBook Pro 13 inch-M1-8/256GB-space', category: "Laptop", image: "/images/products/product-2.jpg", payment: "$120", status: "Pending" },
  { name: "PlayStation 5 Console Digital Edition", category: "Gaming", image: "/images/products/product-3.jpg", payment: "$350", status: "Completed" },
  { name: "Apple Watch Series 8 GPS 45mm", category: "Wearable", image: "/images/products/product-4.jpg", payment: "$80", status: "Cancel" },
  { name: "iPad Air 5th Gen 64GB Wi-Fi", category: "Tablet", image: "/images/products/product-1.jpg", payment: "$220", status: "Completed" },
];

const statusColor = { Completed: "success", Pending: "warning", Cancel: "error" } as const;

const ProductPaymentsTable = () => {
  return (
    <DashboardCard title="Products" subtitle="Latest product payments">
      <TableContainer sx={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        <Table sx={{ whiteSpace: "nowrap", minWidth: { xs: 480, sm: 560 } }}>
          <TableHead>
            <TableRow>
              {["Products", "Payment", "Status"].map((h) => (
                <TableCell key={h}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {h}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((r, i) => (
              <TableRow key={i}>
                <TableCell>
                  <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                    <Avatar src={r.image} variant="rounded" alt={r.name} sx={{ width: 48, height: 48 }} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {r.name}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {r.category}
                      </Typography>
                    </Box>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {r.payment}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={r.status}
                    color={statusColor[r.status]}
                    size="small"
                    sx={{ color: "#fff", fontWeight: 600 }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </DashboardCard>
  );
};

export default ProductPaymentsTable;
