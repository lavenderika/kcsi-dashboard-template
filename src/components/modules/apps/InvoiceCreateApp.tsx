"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Box,
  Breadcrumbs,
  Button,
  Divider,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import {
  IconCircle,
  IconCirclePlus,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";
import {
  formatInvoiceDate,
  useInvoices,
  type InvoiceLine,
  type InvoiceStatus,
} from "./invoiceStore";

let lineSeq = 1;
function newLine(): InvoiceLine {
  lineSeq += 1;
  return {
    id: `line-${lineSeq}`,
    itemName: "",
    unitPrice: 0,
    units: 0,
  };
}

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
        Create Invoice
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
        <Typography color="textPrimary">Invoice Create</Typography>
      </Breadcrumbs>
    </Box>
  );
}

function FieldLabel({
  children,
  sx,
}: {
  children: ReactNode;
  sx?: object;
}) {
  return (
    <Typography
      variant="body1"
      fontWeight={600}
      sx={{ display: "block", mb: "5px", mt: "25px", ...sx }}
    >
      {children}
    </Typography>
  );
}

export default function InvoiceCreateApp() {
  const router = useRouter();
  const { nextId, addInvoice } = useInvoices();
  const invoiceId = nextId();

  const [status, setStatus] = useState<InvoiceStatus>("Pending");
  const [billFrom, setBillFrom] = useState("");
  const [billTo, setBillTo] = useState("");
  const [fromAddress, setFromAddress] = useState("");
  const [billToAddress, setBillToAddress] = useState("");
  const [items, setItems] = useState<InvoiceLine[]>([
    { id: "line-1", itemName: "", unitPrice: 0, units: 0 },
  ]);
  const [orderDate, setOrderDate] = useState("");
  useEffect(() => {
    setOrderDate(formatInvoiceDate());
  }, []);

  const subTotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.units,
    0
  );
  const vat = Math.round(subTotal * 0.1);
  const grandTotal = subTotal + vat;

  const updateItem = (
    id: string,
    patch: Partial<Pick<InvoiceLine, "itemName" | "unitPrice" | "units">>
  ) => {
    setItems((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...patch } : row))
    );
  };

  const addItem = () => setItems((prev) => [...prev, newLine()]);

  const removeItem = (id: string) => {
    setItems((prev) => {
      if (prev.length <= 1) {
        return [newLine()];
      }
      return prev.filter((row) => row.id !== id);
    });
  };

  const handleCreate = () => {
    const created = addInvoice({
      id: invoiceId,
      status,
      orderDate: orderDate || formatInvoiceDate(),
      billFrom: billFrom.trim() || "Untitled",
      billFromEmail: "",
      billFromAddress: fromAddress.trim(),
      billFromPhone: "",
      billTo: billTo.trim() || "Untitled",
      billToEmail: "",
      billToAddress: billToAddress.trim(),
      billToPhone: "",
      items: items.map((item, idx) => ({
        ...item,
        id: item.id || `new-${invoiceId}-${idx}`,
        itemName: item.itemName.trim() || `Item ${idx + 1}`,
      })),
    });
    router.push(`/apps/invoice/detail?id=${created.id}`);
  };

  return (
    <Box>
      <PageHeader />

      <BlankCard>
        <Box sx={{ p: "30px", pb: 3 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
              justifyContent: "space-between",
              gap: 2,
              mb: 3,
            }}
          >
            <Typography variant="h5" fontWeight={600}>
              # {invoiceId}
            </Typography>
            <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
              <Button
                variant="outlined"
                color="error"
                onClick={() => router.push("/apps/invoice/list")}
                sx={{
                  borderRadius: "25px",
                  textTransform: "none",
                  boxShadow: "none",
                  borderColor: "rgba(251, 151, 125, 0.5)",
                  color: "#fb977d",
                  "&:hover": {
                    borderColor: "#fb977d",
                    bgcolor: "#fb977d",
                    color: "#fff",
                  },
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={handleCreate}
                sx={{
                  borderRadius: "25px",
                  textTransform: "none",
                  boxShadow: "none",
                }}
              >
                Create Invoice
              </Button>
            </Box>
          </Box>

          <Divider sx={{ borderColor: "#e5eaef" }} />

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
              justifyContent: "space-between",
              gap: 2,
              mb: 3,
            }}
          >
            <Box sx={{ minWidth: { sm: 220 } }}>
              <FieldLabel>Order Status</FieldLabel>
              <CustomTextField
                select
                fullWidth
                value={status}
                onChange={(e) => setStatus(e.target.value as InvoiceStatus)}
              >
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Shipped">Shipped</MenuItem>
                <MenuItem value="Delivered">Delivered</MenuItem>
              </CustomTextField>
            </Box>
            <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
              <FieldLabel sx={{ textAlign: { sm: "right" } }}>
                Order Date
              </FieldLabel>
              <Typography variant="body1">{orderDate}</Typography>
            </Box>
          </Box>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FieldLabel sx={{ mt: 0 }}>Bill From</FieldLabel>
              <CustomTextField
                fullWidth
                name="billFrom"
                value={billFrom}
                onChange={(e) => setBillFrom(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FieldLabel sx={{ mt: { xs: "25px", sm: 0 } }}>Bill To</FieldLabel>
              <CustomTextField
                fullWidth
                name="billTo"
                value={billTo}
                onChange={(e) => setBillTo(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FieldLabel sx={{ mt: 0 }}>From Address</FieldLabel>
              <CustomTextField
                fullWidth
                name="billFromAddress"
                value={fromAddress}
                onChange={(e) => setFromAddress(e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <FieldLabel sx={{ mt: { xs: "25px", sm: 0 } }}>
                Bill To Address
              </FieldLabel>
              <CustomTextField
                fullWidth
                name="billToAddress"
                value={billToAddress}
                onChange={(e) => setBillToAddress(e.target.value)}
              />
            </Grid>
          </Grid>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
              gap: 2,
            }}
          >
            <Typography variant="h6" fontWeight={600}>
              Items Details :
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<IconPlus size={18} />}
              onClick={addItem}
              sx={{
                borderRadius: "25px",
                textTransform: "none",
                boxShadow: "none",
                flexShrink: 0,
              }}
            >
              Add Item
            </Button>
          </Box>

          <Paper
            variant="outlined"
            sx={{
              borderColor: "#e5eaef",
              borderRadius: "18px",
              boxShadow: "none",
              overflow: "hidden",
            }}
          >
            <TableContainer
              sx={{
                whiteSpace: { xs: "nowrap", md: "unset" },
              }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    {[
                      "Item Name",
                      "Unit Price",
                      "Units",
                      "Total Cost",
                      "Actions",
                    ].map((col) => (
                      <TableCell
                        key={col}
                        sx={{
                          borderBottom: "1px solid #e5eaef",
                          py: 2,
                          px: 2,
                        }}
                      >
                        <Typography
                          variant="h6"
                          fontWeight={600}
                          sx={{ fontSize: 14 }}
                        >
                          {col}
                        </Typography>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {items.map((row) => {
                    const lineTotal = row.unitPrice * row.units;
                    return (
                      <TableRow key={row.id}>
                        <TableCell
                          sx={{ borderBottom: "1px solid #e5eaef", py: 2 }}
                        >
                          <CustomTextField
                            fullWidth
                            placeholder="Item Name"
                            value={row.itemName}
                            onChange={(e) =>
                              updateItem(row.id, { itemName: e.target.value })
                            }
                          />
                        </TableCell>
                        <TableCell
                          sx={{
                            borderBottom: "1px solid #e5eaef",
                            py: 2,
                            minWidth: 120,
                          }}
                        >
                          <CustomTextField
                            fullWidth
                            type="number"
                            placeholder="Unit Price"
                            value={row.unitPrice}
                            onChange={(e) =>
                              updateItem(row.id, {
                                unitPrice: Number(e.target.value) || 0,
                              })
                            }
                            slotProps={{
                              htmlInput: { min: 0 },
                            }}
                          />
                        </TableCell>
                        <TableCell
                          sx={{
                            borderBottom: "1px solid #e5eaef",
                            py: 2,
                            minWidth: 100,
                          }}
                        >
                          <CustomTextField
                            fullWidth
                            type="number"
                            placeholder="Units"
                            value={row.units}
                            onChange={(e) =>
                              updateItem(row.id, {
                                units: Number(e.target.value) || 0,
                              })
                            }
                            slotProps={{
                              htmlInput: { min: 0 },
                            }}
                          />
                        </TableCell>
                        <TableCell
                          sx={{ borderBottom: "1px solid #e5eaef", py: 2 }}
                        >
                          <Typography variant="body1">{lineTotal}</Typography>
                        </TableCell>
                        <TableCell
                          sx={{ borderBottom: "1px solid #e5eaef", py: 2 }}
                        >
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <IconButton
                              color="primary"
                              onClick={addItem}
                              aria-label="Add item"
                            >
                              <IconCirclePlus size={22} />
                            </IconButton>
                            <IconButton
                              onClick={() => removeItem(row.id)}
                              aria-label="Remove item"
                              sx={{
                                color: "#fb977d",
                                "&:hover": {
                                  bgcolor: "rgba(251, 151, 125, 0.02)",
                                },
                              }}
                            >
                              <IconTrash size={20} stroke={1.5} />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          <Box
            sx={{
              mt: 3,
              p: 3,
              bgcolor: "primary.light",
              borderRadius: "18px",
            }}
          >
            {(
              [
                ["Sub Total:", subTotal],
                ["VAT:", vat],
                ["Grand Total:", grandTotal],
              ] as const
            ).map(([label, value], idx, arr) => (
              <Box
                key={label}
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: 3,
                  mb: idx < arr.length - 1 ? 3 : 0,
                }}
              >
                <Typography variant="body1" fontWeight={600}>
                  {label}
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </BlankCard>
    </Box>
  );
}
