"use client";

import { useState } from "react";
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
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";
import { KcsiChildCard, KcsiPageHeader } from "./KcsiChrome";

type OrderStatus = "Completed" | "Pending";

type OrderRow = {
  id: number;
  orderNo: string;
  customer: string;
  avatar: string;
  items: number;
  total: string;
  date: string;
  status: OrderStatus;
};

const rows: OrderRow[] = [
  {
    id: 1,
    orderNo: "ORD - 0124080",
    customer: "Andrew McDownland",
    avatar: "/images/profile/user-1.jpg",
    items: 11,
    total: "$457,000",
    date: "10 Jun, 2021 04:12:29",
    status: "Completed",
  },
  {
    id: 2,
    orderNo: "ORD - 0124060",
    customer: "Andrew McDownland",
    avatar: "/images/profile/user-2.png",
    items: 11,
    total: "$457,000",
    date: "10 Jun, 2021 04:12:29",
    status: "Completed",
  },
  {
    id: 3,
    orderNo: "ORD - 0124568",
    customer: "Christopher Jamil",
    avatar: "/images/profile/user-3.png",
    items: 4,
    total: "$120,000",
    date: "15 Apr, 2021 04:12:50",
    status: "Pending",
  },
  {
    id: 4,
    orderNo: "ORD - 0124578",
    customer: "Christopher Jamil",
    avatar: "/images/profile/user-4.png",
    items: 4,
    total: "$120,000",
    date: "15 Apr, 2021 04:12:50",
    status: "Pending",
  },
  {
    id: 5,
    orderNo: "ORD - 0120146",
    customer: "John Deo",
    avatar: "/images/profile/user-5.png",
    items: 1,
    total: "$45,000",
    date: "10 Jun, 2021 07:46:00",
    status: "Pending",
  },
  {
    id: 6,
    orderNo: "ORD - 0120199",
    customer: "Sunil Joshi",
    avatar: "/images/profile/user-6.jpg",
    items: 7,
    total: "$210,000",
    date: "12 May, 2021 09:22:11",
    status: "Completed",
  },
  {
    id: 7,
    orderNo: "ORD - 0120201",
    customer: "Nirav Joshi",
    avatar: "/images/profile/user-7.jpg",
    items: 3,
    total: "$88,000",
    date: "18 May, 2021 11:05:40",
    status: "Pending",
  },
  {
    id: 8,
    orderNo: "ORD - 0120333",
    customer: "Micheal Doe",
    avatar: "/images/profile/user-8.jpg",
    items: 9,
    total: "$305,000",
    date: "22 May, 2021 14:18:03",
    status: "Completed",
  },
  {
    id: 9,
    orderNo: "ORD - 0120444",
    customer: "Yuvraj Sheth",
    avatar: "/images/profile/user-9.jpg",
    items: 2,
    total: "$64,000",
    date: "01 Jun, 2021 16:33:55",
    status: "Pending",
  },
];

const statusSx: Record<OrderStatus, { bgcolor: string; color: string }> = {
  Completed: { bgcolor: "success.light", color: "success.main" },
  Pending: { bgcolor: "warning.light", color: "warning.main" },
};

const headCellSx = {
  fontWeight: 600,
  color: "text.primary",
  whiteSpace: "nowrap" as const,
};

export default function TablesPaginationApp() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const visible = rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box>
      <KcsiPageHeader title="Pagination Table" />
      <KcsiChildCard title="Pagination Table">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={headCellSx}>Order No.</TableCell>
                <TableCell sx={headCellSx}>Customer</TableCell>
                <TableCell sx={headCellSx}>Items</TableCell>
                <TableCell sx={headCellSx}>Total</TableCell>
                <TableCell sx={headCellSx}>Date</TableCell>
                <TableCell sx={headCellSx}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {visible.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {row.orderNo}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                      <Avatar src={row.avatar} alt={row.customer} sx={{ width: 36, height: 36 }} />
                      <Typography variant="subtitle2">{row.customer}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2">{row.items}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2">{row.total}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2" sx={{ whiteSpace: "nowrap" }}>
                      {row.date}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={row.status}
                      size="small"
                      sx={{
                        ...statusSx[row.status],
                        fontWeight: 500,
                        borderRadius: "6px",
                        height: 24,
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={rows.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10]}
          showFirstButton
          showLastButton
          sx={{ mt: 1 }}
        />
      </KcsiChildCard>
    </Box>
  );
}
