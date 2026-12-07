"use client";

import { Fragment, useState } from "react";
import {
  Box,
  Chip,
  Collapse,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { IconChevronDown, IconChevronUp } from "@tabler/icons-react";
import { KcsiChildCard, KcsiPageHeader } from "./KcsiChrome";

type HistoryRow = {
  date: string;
  customer: string;
  amount: string;
  description?: string;
};

type ProductRow = {
  id: number;
  name: string;
  image: string;
  customer: string;
  inventory: "In Stock" | "Out of Stock";
  price: string;
  items: number;
  history: HistoryRow[];
};

const rows: ProductRow[] = [
  {
    id: 1,
    name: "Good butterscotch ice-cream",
    image: "/images/products/bproduct-1.jpg",
    customer: "Sunil Joshi",
    inventory: "In Stock",
    price: "$250",
    items: 2,
    history: [
      {
        date: "2021-09-01",
        customer: "Sunil Joshi",
        amount: "$250",
        description: "Initial purchase of butterscotch ice-cream pack.",
      },
      {
        date: "2021-09-05",
        customer: "Sunil Joshi",
        amount: "$50",
        description: "Add-on topping kit.",
      },
    ],
  },
  {
    id: 2,
    name: "Supreme fresh tomato available",
    image: "/images/products/bproduct-2.jpg",
    customer: "John Deo",
    inventory: "Out of Stock",
    price: "$450",
    items: 1,
    history: [
      {
        date: "2021-08-12",
        customer: "John Deo",
        amount: "$450",
        description: "Bulk order of fresh tomatoes.",
      },
    ],
  },
  {
    id: 3,
    name: "Red color candy from Gucci",
    image: "/images/products/bproduct-3.jpg",
    customer: "Andrew McDownland",
    inventory: "Out of Stock",
    price: "$150",
    items: 2,
    history: [
      {
        date: "2021-07-22",
        customer: "Andrew McDownland",
        amount: "$150",
        description: "Limited edition candy box.",
      },
      {
        date: "2021-07-28",
        customer: "Andrew McDownland",
        amount: "$75",
        description: "Gift wrap upgrade.",
      },
    ],
  },
  {
    id: 4,
    name: "Stylish night lamp for night",
    image: "/images/products/bproduct-4.jpg",
    customer: "Christopher Jamil",
    inventory: "In Stock",
    price: "$550",
    items: 6,
    history: [
      {
        date: "2021-06-10",
        customer: "Christopher Jamil",
        amount: "$550",
        description: "Night lamp set for bedroom collection.",
      },
    ],
  },
];

const headCellSx = {
  fontWeight: 600,
  color: "text.primary",
  whiteSpace: "nowrap" as const,
};

function Row({ row }: { row: ProductRow }) {
  const [open, setOpen] = useState(false);

  return (
    <Fragment>
      <TableRow hover>
        <TableCell sx={{ width: 56 }}>
          <IconButton size="small" onClick={() => setOpen((v) => !v)} aria-label="expand row">
            {open ? <IconChevronUp size={18} /> : <IconChevronDown size={18} />}
          </IconButton>
        </TableCell>
        <TableCell>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Box
              component="img"
              src={row.image}
              alt={row.name}
              sx={{
                width: 48,
                height: 48,
                borderRadius: 1.5,
                objectFit: "cover",
              }}
            />
            <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
              {row.name}
            </Typography>
          </Stack>
        </TableCell>
        <TableCell>
          <Typography variant="subtitle2">{row.customer}</Typography>
        </TableCell>
        <TableCell>
          <Chip
            label={row.inventory}
            size="small"
            sx={{
              bgcolor: row.inventory === "In Stock" ? "success.main" : "warning.main",
              color: "#fff",
              fontWeight: 500,
              borderRadius: "6px",
              height: 24,
            }}
          />
        </TableCell>
        <TableCell>
          <Typography variant="subtitle2">{row.price}</Typography>
        </TableCell>
        <TableCell>
          <Typography variant="subtitle2">{row.items}</Typography>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell colSpan={6} sx={{ py: 0, borderBottom: open ? undefined : "none" }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ py: 2, px: 1 }}>
              <Typography variant="h6" gutterBottom component="div" sx={{ fontWeight: 600 }}>
                History
              </Typography>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={headCellSx}>Date</TableCell>
                    <TableCell sx={headCellSx}>Customer</TableCell>
                    <TableCell sx={headCellSx}>Amount</TableCell>
                    <TableCell sx={headCellSx}>Description</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.history.map((historyRow) => (
                    <TableRow key={`${historyRow.date}-${historyRow.amount}`}>
                      <TableCell>
                        <Typography variant="body2">{historyRow.date}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{historyRow.customer}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{historyRow.amount}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="textSecondary">
                          {historyRow.description}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </Fragment>
  );
}

export default function TablesCollapsibleApp() {
  return (
    <Box>
      <KcsiPageHeader title="Collapsible Table" />
      <KcsiChildCard title="Collapsible">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ width: 56 }} />
                <TableCell sx={headCellSx}>Product</TableCell>
                <TableCell sx={headCellSx}>Customer</TableCell>
                <TableCell sx={headCellSx}>Inventory</TableCell>
                <TableCell sx={headCellSx}>Price</TableCell>
                <TableCell sx={headCellSx}>Items</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <Row key={row.id} row={row} />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </KcsiChildCard>
    </Box>
  );
}
