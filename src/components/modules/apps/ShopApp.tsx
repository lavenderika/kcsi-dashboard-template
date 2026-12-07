"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Box,
  Button,
  Card,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  OutlinedInput,
  Radio,
  RadioGroup,
  Rating,
  Stack,
  Typography,
} from "@mui/material";
import {
  IconApps,
  IconBook,
  IconDeviceLaptop,
  IconHorseToy,
  IconLayoutGrid,
  IconRosetteDiscount,
  IconSearch,
  IconShirt,
  IconShoppingCart,
  IconSortAscending,
  IconSortDescending,
} from "@tabler/icons-react";
import { ShopCharacter } from "./shopCharacters";
import { PRODUCTS, SWATCHES, inPrice, type Category, type Gender, type Pricing, type SortKey } from "./ecommerceData";

const CATEGORIES: { label: Category; icon: typeof IconApps }[] = [
  { label: "All", icon: IconApps },
  { label: "Fashion", icon: IconShirt },
  { label: "Books", icon: IconBook },
  { label: "Toys", icon: IconHorseToy },
  { label: "Electronics", icon: IconDeviceLaptop },
];

const SORTS: { label: SortKey; icon: typeof IconLayoutGrid }[] = [
  { label: "Newest", icon: IconLayoutGrid },
  { label: "Price: High-Low", icon: IconSortDescending },
  { label: "Price: Low-High", icon: IconSortAscending },
  { label: "Discounted", icon: IconRosetteDiscount },
];

const COLORS = SWATCHES;

function FilterButton({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: typeof IconApps;
  label: string;
  onClick: () => void;
}) {
  return (
    <Button
      fullWidth
      onClick={onClick}
      startIcon={<Icon size={18} stroke={1.7} />}
      sx={{
        justifyContent: "flex-start",
        textTransform: "none",
        color: "text.primary",
        fontWeight: 500,
        fontSize: 14,
        borderRadius: "8px",
        px: 1.25,
        py: 0.85,
        mb: 0.35,
        minHeight: 38,
        bgcolor: active ? "primary.light" : "transparent",
        "& .MuiButton-startIcon": {
          color: active ? "text.primary" : "text.secondary",
          mr: 1.25,
        },
        "&:hover": { bgcolor: active ? "primary.light" : "rgba(17,28,45,0.04)" },
      }}
    >
      {label}
    </Button>
  );
}

export default function ShopApp() {
  const [category, setCategory] = useState<Category>("All");
  const [sort, setSort] = useState<SortKey>("Newest");
  const [gender, setGender] = useState<Gender>("All");
  const [pricing, setPricing] = useState<Pricing>("All");
  const [color, setColor] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (gender !== "All" && p.gender !== gender) return false;
      if (!inPrice(p.price, pricing)) return false;
      if (color && p.color.toLowerCase() !== color.toLowerCase()) return false;
      if (q && !p.title.toLowerCase().includes(q)) return false;
      return true;
    });
    const sorted = [...list];
    if (sort === "Price: High-Low") sorted.sort((a, b) => b.price - a.price);
    if (sort === "Price: Low-High") sorted.sort((a, b) => a.price - b.price);
    if (sort === "Discounted") sorted.sort((a, b) => b.old - b.price - (a.old - a.price));
    return sorted;
  }, [category, color, gender, pricing, query, sort]);

  const reset = () => {
    setCategory("All");
    setSort("Newest");
    setGender("All");
    setPricing("All");
    setColor(null);
    setQuery("");
  };

  return (
    <Card
      elevation={0}
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        borderRadius: "18px",
        overflow: "hidden",
        bgcolor: "background.paper",
        boxShadow: "0 2px 6px rgba(37,83,185,.1)",
      }}
    >
      <Box
        sx={{
          width: { xs: "100%", md: 250 },
          flexShrink: 0,
          boxSizing: "border-box",
          p: 3,
          borderRight: { md: "1px solid" },
          borderBottom: { xs: "1px solid", md: "none" },
          borderColor: "divider",
        }}
      >
        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1.5 }}>
          Filter by Category
        </Typography>
        {CATEGORIES.map((item) => (
          <FilterButton
            key={item.label}
            active={category === item.label}
            icon={item.icon}
            label={item.label}
            onClick={() => setCategory(item.label)}
          />
        ))}

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1.5 }}>
          Sort By
        </Typography>
        {SORTS.map((item) => (
          <FilterButton
            key={item.label}
            active={sort === item.label}
            icon={item.icon}
            label={item.label}
            onClick={() => setSort(item.label)}
          />
        ))}

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
          By Gender
        </Typography>
        <RadioGroup value={gender} onChange={(e) => setGender(e.target.value as Gender)}>
          {(["All", "Men", "Women", "Kids"] as Gender[]).map((item) => (
            <FormControlLabel
              key={item}
              value={item}
              control={<Radio size="small" />}
              label={item}
              sx={{
                mx: 0,
                my: 0.15,
                "& .MuiFormControlLabel-label": { fontSize: 14 },
              }}
            />
          ))}
        </RadioGroup>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
          By Pricing
        </Typography>
        <RadioGroup value={pricing} onChange={(e) => setPricing(e.target.value as Pricing)}>
          {(["All", "0-50", "50-100", "100-200", "Over 200"] as Pricing[]).map((item) => (
            <FormControlLabel
              key={item}
              value={item}
              control={<Radio size="small" />}
              label={item}
              sx={{
                mx: 0,
                my: 0.15,
                "& .MuiFormControlLabel-label": { fontSize: 14 },
              }}
            />
          ))}
        </RadioGroup>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1.5 }}>
          By Colors
        </Typography>
        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mb: 3 }}>
          {COLORS.map((swatch) => {
            const selected = color === swatch;
            return (
              <Box
                key={swatch}
                component="button"
                type="button"
                aria-label={`Color ${swatch}`}
                onClick={() => setColor(selected ? null : swatch)}
                sx={{
                  width: 24,
                  height: 24,
                  p: 0,
                  border: 0,
                  borderRadius: "50%",
                  bgcolor: swatch,
                  cursor: "pointer",
                  boxShadow: selected ? `0 0 0 2px #fff, 0 0 0 4px ${swatch}` : "none",
                }}
              />
            );
          })}
        </Stack>

        <Button
          variant="contained"
          fullWidth
          onClick={reset}
          sx={{
            borderRadius: "25px",
            textTransform: "none",
            boxShadow: "none",
            fontWeight: 600,
            py: 1,
            "&:hover": { boxShadow: "none" },
          }}
        >
          Reset Filters
        </Button>
      </Box>

      <Box sx={{ flex: 1, minWidth: 0, p: 3 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "center" },
            justifyContent: "space-between",
            gap: 2,
            width: "100%",
            pb: 3,
          }}
        >
          <Typography variant="h5" fontWeight={600}>
            Products
          </Typography>
          <OutlinedInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Product"
            size="small"
            startAdornment={
              <InputAdornment position="start">
                <IconSearch size={18} stroke={1.7} />
              </InputAdornment>
            }
            sx={{
              width: { xs: "100%", sm: 230 },
              ml: { sm: "auto" },
              borderRadius: "25px",
              bgcolor: "background.paper",
              "& .MuiOutlinedInput-notchedOutline": { borderRadius: "25px" },
            }}
          />
        </Box>

        {products.length === 0 ? (
          <Typography color="text.secondary" sx={{ textAlign: "center", py: 8 }}>
            No products match these filters.
          </Typography>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                lg: "1fr 1fr 1fr",
              },
              gap: 3,
            }}
          >
            {products.map((product) => (
              <Card
                key={product.id}
                component={Link}
                href={`/apps/ecommerce/detail/${product.id}`}
                elevation={0}
                sx={{
                  borderRadius: "12px",
                  overflow: "visible",
                  boxShadow: "0 2px 8px rgba(37,83,185,.08)",
                  bgcolor: "background.paper",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <Box sx={{ position: "relative" }}>
                  <Box sx={{ aspectRatio: "1 / 0.92", borderRadius: "12px 12px 0 0", overflow: "hidden" }}>
                    <ShopCharacter kind={product.art} />
                  </Box>
                  <IconButton
                    aria-label={`Add ${product.title} to cart`}
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                    }}
                    sx={{
                      position: "absolute",
                      right: 14,
                      bottom: -15,
                      width: 30,
                      height: 30,
                      bgcolor: "primary.main",
                      color: "#fff",
                      "&:hover": { bgcolor: "primary.dark" },
                    }}
                  >
                    <IconShoppingCart size={16} />
                  </IconButton>
                </Box>
                <Box sx={{ px: 2, pt: 2.4, pb: 2 }}>
                  <Typography fontWeight={600} fontSize={15} lineHeight={1.35} sx={{ minHeight: 40, mb: 0.75 }}>
                    {product.title}
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Typography fontWeight={700} color="primary.main" fontSize={15}>
                      ${product.price}
                    </Typography>
                    <Typography
                      fontSize={13}
                      color="text.secondary"
                      sx={{ textDecoration: "line-through" }}
                    >
                      ${product.old}
                    </Typography>
                    <Rating
                      value={product.rating}
                      readOnly
                      size="small"
                      sx={{
                        ml: "auto !important",
                        color: "#f6b93b",
                        "& .MuiRating-iconEmpty": { color: "#d7dee7" },
                      }}
                    />
                  </Stack>
                </Box>
              </Card>
            ))}
          </Box>
        )}
      </Box>
    </Card>
  );
}
