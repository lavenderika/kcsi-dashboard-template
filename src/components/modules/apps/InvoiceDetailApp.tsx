"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Divider,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { IconCircle } from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";
import AppLogo from "@/components/shared/AppLogo";
import {
  formatInvoiceDate,
  invoiceSubTotal,
  invoiceVat,
  useInvoices,
  type Invoice,
  type InvoiceStatus,
} from "./invoiceStore";

const STATUS_COLOR: Record<InvoiceStatus, string> = {
  Shipped: "primary.main",
  Delivered: "#4bd08b",
  Pending: "#f8c076",
};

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
        Invoice Detail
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
        <Typography color="textPrimary">Invoice Details</Typography>
      </Breadcrumbs>
    </Box>
  );
}

function AddressBlock({
  label,
  name,
  email,
  address,
  phone,
}: {
  label: string;
  name: string;
  email: string;
  address: string;
  phone: string;
}) {
  return (
    <Paper
      variant="outlined"
      sx={{
        borderColor: "#e5eaef",
        borderRadius: "18px",
        boxShadow: "none",
        height: "100%",
      }}
    >
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
          {label}
        </Typography>
        <Typography variant="body1">{name}</Typography>
        {email ? <Typography variant="body1">{email}</Typography> : null}
        <Typography variant="body1">{address}</Typography>
        {phone ? <Typography variant="body1">{phone}</Typography> : null}
      </Box>
    </Paper>
  );
}

function DetailBody({ invoice }: { invoice: Invoice }) {
  const subTotal = invoiceSubTotal(invoice);
  const vat = invoiceVat(subTotal);
  const grandTotal = subTotal + vat;
  const [dateLabel, setDateLabel] = useState(invoice.orderDate);

  useEffect(() => {
    setDateLabel(invoice.orderDate || formatInvoiceDate());
  }, [invoice.orderDate]);

  return (
    <BlankCard>
      <Box sx={{ p: "30px", pb: 3 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            gap: { xs: 2, sm: 0 },
            mb: 2,
          }}
        >
          <Box sx={{ width: { sm: 180 }, flexShrink: 0 }}>
            <Typography variant="h5" fontWeight={600}>
              # {invoice.id}
            </Typography>
            <Box sx={{ mt: 1 }}>
              <Chip
                label={dateLabel}
                size="small"
                variant="outlined"
                color="secondary"
                sx={{
                  height: 24,
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  borderColor: "rgba(112, 122, 130, 0.7)",
                  color: "#707a82",
                  maxWidth: "none",
                  "& .MuiChip-label": {
                    px: "8px",
                    overflow: "visible",
                    textOverflow: "clip",
                  },
                }}
              />
            </Box>
          </Box>

          <Box
            component={Link}
            href="/"
            sx={{
              height: 70,
              width: 180,
              overflow: "hidden",
              display: "block",
              flexShrink: 0,
              alignSelf: { xs: "flex-start", sm: "center" },
            }}
          >
            <AppLogo variant="icon" href={false} height={44} />
          </Box>

          <Box
            sx={{
              textAlign: { xs: "left", sm: "right" },
              flexShrink: 0,
              alignSelf: { xs: "flex-start", sm: "center" },
            }}
          >
            <Chip
              label={invoice.status}
              size="small"
              sx={{
                height: 24,
                fontWeight: 600,
                fontSize: "0.75rem",
                bgcolor: STATUS_COLOR[invoice.status],
                color: "#fff",
              }}
            />
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#e5eaef" }} />

        <Grid container spacing={3} sx={{ mt: 0, mb: "30px", pt: 3 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <AddressBlock
              label="From :"
              name={invoice.billFrom}
              email={invoice.billFromEmail}
              address={invoice.billFromAddress}
              phone={invoice.billFromPhone}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <AddressBlock
              label="To :"
              name={invoice.billTo}
              email={invoice.billToEmail}
              address={invoice.billToAddress}
              phone={invoice.billToPhone}
            />
          </Grid>
        </Grid>

        <Paper
          variant="outlined"
          sx={{
            borderColor: "#e5eaef",
            borderRadius: "18px",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {["Item Name", "Unit Price", "Unit", "Total Cost"].map(
                    (col, idx) => (
                      <TableCell
                        key={col}
                        align={idx === 3 ? "right" : "left"}
                        sx={{
                          borderBottom: "1px solid #e5eaef",
                          py: 2,
                          px: 2,
                        }}
                      >
                        <Typography variant="h6" fontWeight={600}>
                          {col}
                        </Typography>
                      </TableCell>
                    )
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {invoice.items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell sx={{ borderBottom: "1px solid #e5eaef", py: 2 }}>
                      <Typography variant="body1">{item.itemName}</Typography>
                    </TableCell>
                    <TableCell sx={{ borderBottom: "1px solid #e5eaef", py: 2 }}>
                      <Typography variant="body1">{item.unitPrice}</Typography>
                    </TableCell>
                    <TableCell sx={{ borderBottom: "1px solid #e5eaef", py: 2 }}>
                      <Typography variant="body1">{item.units}</Typography>
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ borderBottom: "1px solid #e5eaef", py: 2 }}
                    >
                      <Typography variant="body1">
                        {item.unitPrice * item.units}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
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
              ["Vat:", vat],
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

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
            mt: 3,
            width: "100%",
          }}
        >
          <Button
            component={Link}
            href={`/apps/invoice/edit?id=${invoice.id}`}
            variant="contained"
            color="secondary"
            sx={{
              borderRadius: "25px",
              textTransform: "none",
              boxShadow: "none",
              px: 2,
            }}
          >
            Edit Invoice
          </Button>
          <Button
            component={Link}
            href="/apps/invoice/list"
            variant="contained"
            color="primary"
            sx={{
              borderRadius: "25px",
              textTransform: "none",
              boxShadow: "none",
              px: 2,
            }}
          >
            Back to Invoice List
          </Button>
        </Box>
      </Box>
    </BlankCard>
  );
}

export default function InvoiceDetailApp() {
  const searchParams = useSearchParams();
  const { invoices, getInvoice, ready } = useInvoices();
  const rawId = searchParams.get("id");
  const parsedId = rawId ? Number(rawId) : NaN;
  const invoice =
    Number.isFinite(parsedId) && parsedId > 0
      ? getInvoice(parsedId)
      : invoices[0];

  return (
    <Box>
      <PageHeader />
      {!ready ? null : invoice ? (
        <DetailBody invoice={invoice} />
      ) : (
        <BlankCard>
          <Box sx={{ p: "30px" }}>
            <Typography>Please select an invoice.</Typography>
            <Button
              component={Link}
              href="/apps/invoice/list"
              variant="contained"
              sx={{ mt: 2, borderRadius: "25px", boxShadow: "none" }}
            >
              Back to Invoice List
            </Button>
          </Box>
        </BlankCard>
      )}
    </Box>
  );
}
