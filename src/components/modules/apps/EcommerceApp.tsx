"use client";

import {
  Box,
  Button,
  Chip,
  Grid,
  Rating,
  Stack,
  Typography,
} from "@mui/material";
import BlankCard from "@/components/shared/BlankCard";
import DashboardCard from "@/components/shared/DashboardCard";

const PRODUCTS = [
  { name: "Cute Soft Teddybear", price: 285, old: 345, rating: 4, img: "/images/products/product-1.jpg" },
  { name: "MacBook Air Pro", price: 650, old: 900, rating: 5, img: "/images/products/product-2.jpg" },
  { name: "Gaming Console Box", price: 250, old: 300, rating: 3, img: "/images/products/product-3.jpg" },
  { name: "Boat Headphone", price: 50, old: 70, rating: 4, img: "/images/products/product-4.jpg" },
  { name: "Stylish Night Lamp", price: 40, old: 55, rating: 4, img: "/images/products/product-1.jpg" },
  { name: "Camera Lens Kit", price: 120, old: 160, rating: 5, img: "/images/products/product-2.jpg" },
];

export default function EcommerceApp({ title }: { title: string }) {
  const isCheckout = title.toLowerCase().includes("checkout");
  const isList = title.toLowerCase().includes("list");
  const isDetail = title.toLowerCase().includes("detail");
  const isEdit = title.toLowerCase().includes("edit") || title.toLowerCase().includes("add");

  if (isCheckout) {
    return (
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <DashboardCard title="Cart Items">
            <Stack spacing={2}>
              {PRODUCTS.slice(0, 3).map((p) => (
                <Stack key={p.name} direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Box component="img" src={p.img} alt="" sx={{ width: 72, height: 72, borderRadius: "8px", objectFit: "cover" }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography fontWeight={600}>{p.name}</Typography>
                    <Typography color="textSecondary">${p.price}</Typography>
                  </Box>
                  <Chip label="1" size="small" />
                </Stack>
              ))}
            </Stack>
          </DashboardCard>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <DashboardCard title="Order Summary">
            <Stack spacing={1.5}>
              <Stack direction="row" sx={{ justifyContent: "space-between" }}><Typography>Subtotal</Typography><Typography fontWeight={600}>$985</Typography></Stack>
              <Stack direction="row" sx={{ justifyContent: "space-between" }}><Typography>Discount</Typography><Typography color="success.main">-$40</Typography></Stack>
              <Stack direction="row" sx={{ justifyContent: "space-between" }}><Typography>Total</Typography><Typography variant="h5" fontWeight={700}>$945</Typography></Stack>
              <Button variant="contained" size="large">Proceed to Payment</Button>
            </Stack>
          </DashboardCard>
        </Grid>
      </Grid>
    );
  }

  if (isDetail) {
    const p = PRODUCTS[0];
    return (
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5 }}>
          <BlankCard>
            <Box component="img" src={p.img} alt={p.name} sx={{ width: "100%", height: 360, objectFit: "cover" }} />
          </BlankCard>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <DashboardCard>
            <Chip label="In Stock" color="success" size="small" sx={{ mb: 1 }} />
            <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>{p.name}</Typography>
            <Rating value={p.rating} readOnly sx={{ mb: 2 }} />
            <Stack direction="row" spacing={1} sx={{ alignItems: "baseline", mb: 2 }}>
              <Typography variant="h3" fontWeight={700}>${p.price}</Typography>
              <Typography sx={{ textDecoration: "line-through" }} color="textSecondary">${p.old}</Typography>
            </Stack>
            <Typography color="textSecondary" sx={{ mb: 3 }}>
              Soft premium product detail page inspired by KCSI ecommerce layout.
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="contained" size="large">Buy Now</Button>
              <Button variant="outlined" size="large">Add to Cart</Button>
            </Stack>
          </DashboardCard>
        </Grid>
      </Grid>
    );
  }

  if (isEdit) {
    return (
      <DashboardCard title={title}>
        <Grid container spacing={3}>
          {["Product Name", "Category", "Price", "Discount", "Description", "Stock"].map((label) => (
            <Grid key={label} size={{ xs: 12, md: label === "Description" ? 12 : 6 }}>
              <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>{label}</Typography>
              <Box
                component="input"
                placeholder={label}
                sx={{
                  width: "100%",
                  p: 1.5,
                  borderRadius: "7px",
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "transparent",
                  color: "text.primary",
                  font: "inherit",
                }}
              />
            </Grid>
          ))}
          <Grid size={12}>
            <Button variant="contained">Save Product</Button>
          </Grid>
        </Grid>
      </DashboardCard>
    );
  }

  return (
    <Grid container spacing={3}>
      {(isList ? PRODUCTS : PRODUCTS).map((p) => (
        <Grid key={p.name} size={{ xs: 12, sm: 6, lg: isList ? 12 : 4 }}>
          <BlankCard>
            {isList ? (
              <Stack direction="row" spacing={2} sx={{ p: 2, alignItems: "center" }}>
                <Box component="img" src={p.img} alt="" sx={{ width: 88, height: 88, borderRadius: "8px", objectFit: "cover" }} />
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700}>{p.name}</Typography>
                  <Rating value={p.rating} size="small" readOnly />
                  <Typography fontWeight={700} color="primary.main">${p.price}</Typography>
                </Box>
                <Button variant="contained" size="small">Edit</Button>
              </Stack>
            ) : (
              <Box>
                <Box component="img" src={p.img} alt={p.name} sx={{ width: "100%", height: 200, objectFit: "cover" }} />
                <Box sx={{ p: 2 }}>
                  <Typography fontWeight={700} sx={{ mb: 0.5 }}>{p.name}</Typography>
                  <Rating value={p.rating} size="small" readOnly sx={{ mb: 1 }} />
                  <Stack direction="row" spacing={1} sx={{ alignItems: "baseline" }}>
                    <Typography fontWeight={700}>${p.price}</Typography>
                    <Typography variant="body2" sx={{ textDecoration: "line-through" }} color="textSecondary">${p.old}</Typography>
                  </Stack>
                </Box>
              </Box>
            )}
          </BlankCard>
        </Grid>
      ))}
    </Grid>
  );
}
