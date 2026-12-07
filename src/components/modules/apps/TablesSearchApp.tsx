"use client";

import { useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Checkbox,
  IconButton,
  InputAdornment,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { IconDotsVertical, IconFilter, IconSearch } from "@tabler/icons-react";
import { KcsiChildCard, KcsiPageHeader } from "./KcsiChrome";

type StockStatus = "InStock" | "Out of Stock";

type ProductRow = {
  id: number;
  name: string;
  category: string;
  image: string;
  date: string;
  status: StockStatus;
  price: string;
};

const products: ProductRow[] = [
  {
    id: 1,
    name: "Cute Soft Teddybear",
    category: "toys",
    image: "/images/products/bproduct-1.jpg",
    date: "Sat, Dec 5 2026",
    status: "InStock",
    price: "$285",
  },
  {
    id: 2,
    name: "MacBook Air Pro",
    category: "fashion electronics",
    image: "/images/products/bproduct-2.jpg",
    date: "Fri, Dec 4 2026",
    status: "Out of Stock",
    price: "$650",
  },
  {
    id: 3,
    name: "Gaming Console",
    category: "electronics",
    image: "/images/products/bproduct-3.jpg",
    date: "Fri, Dec 4 2026",
    status: "InStock",
    price: "$25",
  },
  {
    id: 4,
    name: "Boat Headphone",
    category: "electronics",
    image: "/images/products/bproduct-4.jpg",
    date: "Wed, Dec 2 2026",
    status: "InStock",
    price: "$50",
  },
  {
    id: 5,
    name: "Toy Dino for Fun",
    category: "toys",
    image: "/images/products/bproduct-5.jpg",
    date: "Mon, Nov 30 2026",
    status: "InStock",
    price: "$210",
  },
  {
    id: 6,
    name: "Fresh Tomato Pack",
    category: "grocery",
    image: "/images/products/bproduct-6.jpg",
    date: "Sun, Nov 29 2026",
    status: "InStock",
    price: "$18",
  },
  {
    id: 7,
    name: "Red Candy Box",
    category: "food",
    image: "/images/products/bproduct-7.jpg",
    date: "Sat, Nov 28 2026",
    status: "Out of Stock",
    price: "$42",
  },
  {
    id: 8,
    name: "Night Lamp Deluxe",
    category: "home",
    image: "/images/products/bproduct-8.jpg",
    date: "Fri, Nov 27 2026",
    status: "InStock",
    price: "$95",
  },
  {
    id: 9,
    name: "Butterscotch Ice Cream",
    category: "food",
    image: "/images/products/bproduct-9.jpg",
    date: "Thu, Nov 26 2026",
    status: "InStock",
    price: "$12",
  },
  {
    id: 10,
    name: "Office Chair Pro",
    category: "furniture",
    image: "/images/products/bproduct-10.jpg",
    date: "Wed, Nov 25 2026",
    status: "Out of Stock",
    price: "$320",
  },
  {
    id: 11,
    name: "Fitness Watch Band",
    category: "electronics",
    image: "/images/products/bproduct-11.jpg",
    date: "Tue, Nov 24 2026",
    status: "InStock",
    price: "$75",
  },
  {
    id: 12,
    name: "Organic Green Apples",
    category: "grocery",
    image: "/images/products/bproduct-12.jpg",
    date: "Mon, Nov 23 2026",
    status: "InStock",
    price: "$22",
  },
];

const headCellSx = {
  fontWeight: 600,
  color: "text.primary",
  whiteSpace: "nowrap" as const,
};

function StatusDot({ status }: { status: StockStatus }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          bgcolor: status === "InStock" ? "success.main" : "warning.main",
          flexShrink: 0,
        }}
      />
      <Typography variant="subtitle2">{status}</Typography>
    </Stack>
  );
}

export default function TablesSearchApp() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q),
    );
  }, [query]);

  const visible = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleSelectAll = (checked: boolean) => {
    setSelected(checked ? filtered.map((r) => r.id) : []);
  };

  const handleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <Box>
      <KcsiPageHeader title="Search Table" />
      <KcsiChildCard title="Search Table">
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "space-between", mb: 2 }}
        >
          <TextField
            size="small"
            placeholder="Search Product."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IconSearch size={18} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              maxWidth: 320,
              width: "100%",
              "& .MuiOutlinedInput-root": {
                bgcolor: "grey.50",
                borderRadius: 1.5,
              },
            }}
          />
          <IconButton aria-label="filter">
            <IconFilter size={20} />
          </IconButton>
        </Stack>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox
                    color="primary"
                    indeterminate={
                      selected.length > 0 && selected.length < filtered.length
                    }
                    checked={
                      filtered.length > 0 && selected.length === filtered.length
                    }
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                </TableCell>
                <TableCell sx={headCellSx}>Products</TableCell>
                <TableCell sx={headCellSx}>Date</TableCell>
                <TableCell sx={headCellSx}>Status</TableCell>
                <TableCell sx={headCellSx}>Price</TableCell>
                <TableCell sx={headCellSx}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {visible.map((row) => {
                const isSelected = selected.includes(row.id);
                return (
                  <TableRow key={row.id} hover selected={isSelected}>
                    <TableCell padding="checkbox">
                      <Checkbox
                        color="primary"
                        checked={isSelected}
                        onChange={() => handleSelect(row.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <Avatar
                          src={row.image}
                          alt={row.name}
                          sx={{ width: 42, height: 42 }}
                        />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {row.name}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {row.category}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ whiteSpace: "nowrap" }}>
                        {row.date}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <StatusDot status={row.status} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {row.price}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <IconButton size="small">
                        <IconDotsVertical size={18} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })}
              {visible.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    <Typography color="textSecondary">No products found.</Typography>
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filtered.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 12]}
          sx={{ mt: 1 }}
        />
      </KcsiChildCard>
    </Box>
  );
}
