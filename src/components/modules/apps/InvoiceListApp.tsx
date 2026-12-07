"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Box,
  Breadcrumbs,
  Button,
  Checkbox,
  Chip,
  Grid,
  IconButton,
  InputAdornment,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import {
  IconCircle,
  IconEdit,
  IconEye,
  IconListDetails,
  IconSearch,
  IconShoppingBag,
  IconSortAscending,
  IconTrash,
  IconTruck,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";
import {
  invoiceSubTotal,
  useInvoices,
  type InvoiceStatus,
} from "./invoiceStore";

type FilterKey = "Total" | InvoiceStatus;

const STATUS_CHIP: Record<InvoiceStatus, string> = {
  Shipped: "primary.main",
  Delivered: "#4bd08b",
  Pending: "#f8c076",
};

const SUMMARY: {
  key: FilterKey;
  label: string;
  bg: string;
  color: string;
  icon: typeof IconListDetails;
}[] = [
  {
    key: "Total",
    label: "Total",
    bg: "primary.light",
    color: "primary.main",
    icon: IconListDetails,
  },
  {
    key: "Shipped",
    label: "Shipped",
    bg: "#e7ecf0",
    color: "#707a82",
    icon: IconShoppingBag,
  },
  {
    key: "Delivered",
    label: "Delivered",
    bg: "#dffff3",
    color: "#4bd08b",
    icon: IconTruck,
  },
  {
    key: "Pending",
    label: "Pending",
    bg: "#fff6ea",
    color: "#f8c076",
    icon: IconSortAscending,
  },
];

function PageHeader() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        flexDirection: { xs: "column", sm: "row" },
        gap: 1.5,
        bgcolor: "background.paper",
        borderRadius: "81px",
        px: { xs: 2.5, sm: 3.125 },
        pt: 3.75,
        pb: 2.5,
        mb: 3.75,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Typography variant="h4" fontWeight={600} sx={{ mb: 0 }}>
        Invoice List
      </Typography>
      <Breadcrumbs
        aria-label="breadcrumb"
        separator={
          <IconCircle
            size={5}
            fill="currentColor"
            style={{ opacity: 0.6, margin: "0 5px" }}
          />
        }
        sx={{
          ml: { xs: "auto", sm: 0 },
          "& .MuiBreadcrumbs-ol": {
            alignItems: "center",
            justifyContent: "flex-end",
          },
          "& .MuiTypography-root": { fontSize: "0.875rem" },
        }}
      >
        <Typography
          component={Link}
          href="/"
          color="textPrimary"
          sx={{ textDecoration: "none" }}
        >
          Home
        </Typography>
        <Typography color="textPrimary">Invoice List</Typography>
      </Breadcrumbs>
    </Box>
  );
}

export default function InvoiceListApp() {
  const { invoices, deleteInvoice, deleteInvoices } = useInvoices();
  const [filter, setFilter] = useState<FilterKey>("Total");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<number[]>([]);

  const counts = useMemo(
    () => ({
      Total: invoices.length,
      Shipped: invoices.filter((i) => i.status === "Shipped").length,
      Delivered: invoices.filter((i) => i.status === "Delivered").length,
      Pending: invoices.filter((i) => i.status === "Pending").length,
    }),
    [invoices]
  );

  const filtered = useMemo(() => {
    let list =
      filter === "Total"
        ? invoices
        : invoices.filter((i) => i.status === filter);
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((i) => {
      const total = invoiceSubTotal(i);
      return (
        i.billFrom.toLowerCase().includes(q) ||
        i.billTo.toLowerCase().includes(q) ||
        i.status.toLowerCase().includes(q) ||
        String(i.id).includes(q) ||
        String(total).includes(q)
      );
    });
  }, [invoices, filter, query]);

  const allSelected =
    filtered.length > 0 && filtered.every((i) => selected.includes(i.id));
  const someSelected =
    filtered.some((i) => selected.includes(i.id)) && !allSelected;

  const toggleAll = () => {
    if (allSelected) {
      setSelected((prev) =>
        prev.filter((id) => !filtered.some((i) => i.id === id))
      );
    } else {
      setSelected((prev) => [
        ...new Set([...prev, ...filtered.map((i) => i.id)]),
      ]);
    }
  };

  const toggleOne = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const removeInvoice = (id: number) => {
    deleteInvoice(id);
    setSelected((prev) => prev.filter((x) => x !== id));
  };

  return (
    <Box>
      <PageHeader />

      <BlankCard>
        <Box sx={{ p: { xs: 2.5, md: 3.75 } }}>
          <Grid container spacing={3}>
            {SUMMARY.map((item) => {
              const Icon = item.icon;
              return (
                <Grid key={item.key} size={{ xs: 12, sm: 6, lg: 3 }}>
                  <Box
                    onClick={() => setFilter(item.key)}
                    sx={{
                      p: 3,
                      borderRadius: "18px",
                      bgcolor: item.bg,
                      cursor: "pointer",
                      transition: "0.1s ease-in",
                      outline:
                        filter === item.key
                          ? `2px solid ${item.color}`
                          : "none",
                      outlineOffset: 2,
                      "&:hover": { transform: "scale(1.02)" },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: "50%",
                          bgcolor: item.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fff",
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={22} stroke={2} />
                      </Box>
                      <Box>
                        <Typography variant="body1">{item.label}</Typography>
                        <Typography variant="body1" fontWeight={500}>
                          {counts[item.key]} Invoices
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
              );
            })}
          </Grid>

          <Box
            sx={{
              mt: 3,
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
              justifyContent: "space-between",
              gap: { xs: 1.5, sm: 2, md: 4 },
              width: "100%",
            }}
          >
            <TextField
              size="small"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{
                width: { xs: "100%", sm: 280 },
                flexShrink: 0,
                "& .MuiOutlinedInput-root": { borderRadius: "18px" },
              }}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconSearch size={18} stroke={1.5} />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <Stack
              direction="row"
              spacing={1}
              sx={{
                ml: { sm: "auto" },
                flexShrink: 0,
                justifyContent: "flex-end",
              }}
            >
              {selected.length > 0 && (
                <Button
                  color="error"
                  variant="outlined"
                  onClick={() => {
                    deleteInvoices(selected);
                    setSelected([]);
                  }}
                  sx={{ borderRadius: "25px" }}
                >
                  Delete ({selected.length})
                </Button>
              )}
              <Button
                component={Link}
                href="/apps/invoice/create"
                variant="contained"
                sx={{ borderRadius: "25px", boxShadow: "none" }}
              >
                New Invoice
              </Button>
            </Stack>
          </Box>

          <TableContainer sx={{ mt: 2, overflowX: "auto" }}>
            <Table sx={{ minWidth: 720 }}>
              <TableHead>
                <TableRow>
                  <TableCell
                    padding="checkbox"
                    sx={{
                      borderBottom: "1px solid #e5eaef",
                      width: 48,
                      pl: 0.5,
                    }}
                  >
                    <Checkbox
                      size="small"
                      checked={allSelected}
                      indeterminate={someSelected}
                      onChange={toggleAll}
                    />
                  </TableCell>
                  {["Id", "Bill From", "Bill To", "Total Cost", "Status"].map(
                    (h) => (
                      <TableCell
                        key={h}
                        sx={{ borderBottom: "1px solid #e5eaef", py: 2 }}
                      >
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 600, fontSize: "0.875rem" }}
                        >
                          {h}
                        </Typography>
                      </TableCell>
                    )
                  )}
                  <TableCell
                    align="center"
                    sx={{ borderBottom: "1px solid #e5eaef", py: 2 }}
                  >
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 600, fontSize: "0.875rem" }}
                    >
                      Action
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                      <Typography color="text.secondary">
                        No invoices found
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((invoice) => {
                    const total = invoiceSubTotal(invoice);
                    return (
                      <TableRow key={invoice.id} hover>
                        <TableCell
                          padding="checkbox"
                          sx={{
                            borderBottom: "1px solid #e5eaef",
                            pl: 0.5,
                          }}
                        >
                          <Checkbox
                            size="small"
                            checked={selected.includes(invoice.id)}
                            onChange={() => toggleOne(invoice.id)}
                          />
                        </TableCell>
                        <TableCell
                          sx={{ borderBottom: "1px solid #e5eaef", py: 2.5 }}
                        >
                          <Typography sx={{ fontSize: 14 }}>
                            {invoice.id}
                          </Typography>
                        </TableCell>
                        <TableCell
                          sx={{ borderBottom: "1px solid #e5eaef", py: 2.5 }}
                        >
                          <Typography sx={{ fontSize: 14 }}>
                            {invoice.billFrom}
                          </Typography>
                        </TableCell>
                        <TableCell
                          sx={{ borderBottom: "1px solid #e5eaef", py: 2.5 }}
                        >
                          <Typography sx={{ fontSize: 14 }}>
                            {invoice.billTo}
                          </Typography>
                        </TableCell>
                        <TableCell
                          sx={{ borderBottom: "1px solid #e5eaef", py: 2.5 }}
                        >
                          <Typography sx={{ fontSize: 14 }}>{total}</Typography>
                        </TableCell>
                        <TableCell
                          sx={{ borderBottom: "1px solid #e5eaef", py: 2.5 }}
                        >
                          <Chip
                            label={invoice.status}
                            size="small"
                            sx={{
                              height: 24,
                              fontWeight: 600,
                              fontSize: "0.75rem",
                              bgcolor: STATUS_CHIP[invoice.status],
                              color: "#fff",
                            }}
                          />
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ borderBottom: "1px solid #e5eaef", py: 2.5 }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              justifyContent: "center",
                              gap: 0.5,
                            }}
                          >
                            <IconButton
                              component={Link}
                              href={`/apps/invoice/edit?id=${invoice.id}`}
                              size="small"
                              aria-label="Edit"
                              sx={{ color: "#4bd08b" }}
                            >
                              <IconEdit size={18} stroke={1.5} />
                            </IconButton>
                            <IconButton
                              component={Link}
                              href={`/apps/invoice/detail?id=${invoice.id}`}
                              size="small"
                              aria-label="View"
                              sx={{ color: "primary.main" }}
                            >
                              <IconEye size={18} stroke={1.5} />
                            </IconButton>
                            <IconButton
                              size="small"
                              aria-label="Delete"
                              onClick={() => removeInvoice(invoice.id)}
                              sx={{ color: "#fb977d" }}
                            >
                              <IconTrash size={18} stroke={1.5} />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </BlankCard>
    </Box>
  );
}
