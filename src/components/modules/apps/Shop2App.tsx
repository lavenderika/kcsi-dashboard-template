"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  Divider,
  Drawer,
  Fab,
  FormControlLabel,
  InputAdornment,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Radio,
  RadioGroup,
  Skeleton,
  Snackbar,
  Stack,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import {
  IconAd2,
  IconBasket,
  IconCheck,
  IconChevronDown,
  IconCircles,
  IconDeviceLaptop,
  IconHanger,
  IconHeart,
  IconHorseToy,
  IconMenu2,
  IconNotebook,
  IconSearch,
  IconSortAscending2,
  IconSortDescending2,
  IconStarFilled,
} from "@tabler/icons-react";
import { ShopCharacter } from "./shopCharacters";
import { PRODUCTS } from "./ecommerceData";

const RADIUS = "7px";

const CATEGORIES: { name: string; sort: string; icon: typeof IconCircles }[] = [
  { name: "All", sort: "All", icon: IconCircles },
  { name: "Fashion", sort: "fashion", icon: IconHanger },
  { name: "Books", sort: "books", icon: IconNotebook },
  { name: "Toys", sort: "toys", icon: IconHorseToy },
  { name: "Electronics", sort: "electronics", icon: IconDeviceLaptop },
];

const SORTS: { value: string; label: string; icon: typeof IconAd2 }[] = [
  { value: "newest", label: "Newest", icon: IconAd2 },
  { value: "priceDesc", label: "Price: High-Low", icon: IconSortAscending2 },
  { value: "priceAsc", label: "Price: Low-High", icon: IconSortDescending2 },
  { value: "discount", label: "Discounted", icon: IconAd2 },
];

const GENDERS = ["All", "Men", "Women", "Kids"];
const PRICES = [
  { label: "All", value: "All" },
  { label: "0-50", value: "0-50" },
  { label: "50-100", value: "50-100" },
  { label: "100-200", value: "100-200" },
  { label: "Over 200", value: "200-99999" },
];

const COLORS = ["All", ...Array.from(new Set(PRODUCTS.map((product) => product.color)))];

function inPrice(price: number, band: string) {
  if (band === "All") return true;
  const [min, max] = band.split("-").map(Number);
  return price >= min && price <= max;
}

function FilterMenuButton({
  label,
  open,
  onClick,
}: {
  label: string;
  open: boolean;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <Button
      id="sort-button"
      aria-controls={open ? "sort-menu" : undefined}
      aria-haspopup="true"
      aria-expanded={open ? "true" : undefined}
      onClick={onClick}
      sx={{
        bgcolor: "transparent",
        color: "inherit",
        "&:hover": { bgcolor: "transparent", color: "inherit" },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {label} <IconChevronDown size={18} />
      </Box>
    </Button>
  );
}

function ColorSwatches({
  size,
  gap,
  selected,
  onSelect,
}: {
  size: number;
  gap: number;
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <Stack direction="row" sx={{ flexWrap: "wrap", gap }}>
      {COLORS.filter((swatch) => swatch !== "All").map((swatch) => (
        <Avatar
          key={swatch}
          aria-label={swatch}
          onClick={() => onSelect(selected === swatch ? "All" : swatch)}
          sx={{ bgcolor: swatch, width: size, height: size, cursor: "pointer", fontSize: 13 }}
        >
          {selected === swatch ? <IconCheck size={13} /> : null}
        </Avatar>
      ))}
    </Stack>
  );
}

function VerticalFilters({
  category,
  sort,
  gender,
  pricing,
  color,
  onCategory,
  onSort,
  onGender,
  onPricing,
  onColor,
  onReset,
}: {
  category: string;
  sort: string;
  gender: string;
  pricing: string;
  color: string;
  onCategory: (value: string) => void;
  onSort: (value: string) => void;
  onGender: (value: string) => void;
  onPricing: (value: string) => void;
  onColor: (value: string) => void;
  onReset: () => void;
}) {
  return (
    <List>
      <Typography variant="subtitle2" sx={{ fontWeight: 600, px: 3, mt: 2, pb: 2 }}>
        Filter by Category
      </Typography>
      {CATEGORIES.map((item) => {
        const Icon = item.icon;
        return (
          <ListItemButton
            key={item.sort}
            selected={category === item.sort}
            onClick={() => onCategory(item.sort)}
            sx={{ mb: 1, mx: 3, borderRadius: RADIUS }}
          >
            <ListItemIcon sx={{ minWidth: "30px" }}>
              <Icon stroke={1.5} size={19} />
            </ListItemIcon>
            <ListItemText primary={item.name} />
          </ListItemButton>
        );
      })}
      <Divider />
      <Typography variant="subtitle2" sx={{ fontWeight: 600, px: 3, mt: 3, pb: 2 }}>
        Sort By
      </Typography>
      {SORTS.map((item) => {
        const Icon = item.icon;
        return (
          <ListItemButton
            key={item.value}
            selected={sort === item.value}
            onClick={() => onSort(item.value)}
            sx={{ mb: 1, mx: 3, borderRadius: RADIUS }}
          >
            <ListItemIcon sx={{ minWidth: "30px" }}>
              <Icon stroke={1.5} size={19} />
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        );
      })}
      <Divider />
      <Box sx={{ p: 3 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
          By Gender
        </Typography>
        <br />
        <RadioGroup value={gender} onChange={(event) => onGender(event.target.value)}>
          {GENDERS.map((item) => (
            <FormControlLabel key={item} value={item} control={<Radio />} label={item} />
          ))}
        </RadioGroup>
      </Box>
      <Divider />
      <Typography variant="h6" sx={{ px: 3, mt: 3, pb: 2 }}>
        By Pricing
      </Typography>
      <Box sx={{ p: 3, pt: 0 }}>
        <RadioGroup value={pricing} onChange={(event) => onPricing(event.target.value)}>
          {PRICES.map((item) => (
            <FormControlLabel key={item.value} value={item.value} control={<Radio />} label={item.label} />
          ))}
        </RadioGroup>
      </Box>
      <Divider />
      <Typography variant="h6" sx={{ px: 3, mt: 3, pb: 2 }}>
        By Colors
      </Typography>
      <Box sx={{ p: 3, pt: 0 }}>
        <ColorSwatches size={24} selected={color} onSelect={onColor} sx={{ gap: 1 }} />
      </Box>
      <Divider />
      <Box sx={{ p: 3 }}>
        <Button variant="contained" onClick={onReset} fullWidth>
          Reset Filters
        </Button>
      </Box>
    </List>
  );
}

export default function Shop2App() {
  const theme = useTheme();
  const [drawer, setDrawer] = useState(false);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [gender, setGender] = useState("All");
  const [pricing, setPricing] = useState("All");
  const [color, setColor] = useState("All");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sortAnchor, setSortAnchor] = useState<HTMLElement | null>(null);
  const [genderAnchor, setGenderAnchor] = useState<HTMLElement | null>(null);
  const [priceAnchor, setPriceAnchor] = useState<HTMLElement | null>(null);
  const [colorAnchor, setColorAnchor] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (category !== "All" && product.category.toLowerCase() !== category) return false;
      if (gender !== "All" && product.gender !== gender) return false;
      if (!inPrice(product.price, pricing)) return false;
      if (color !== "All" && product.color !== color) return false;
      if (q && !product.title.toLowerCase().includes(q)) return false;
      return true;
    });
    const sorted = [...list];
    if (sort === "priceDesc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "priceAsc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "discount") sorted.sort((a, b) => b.old - b.price - (a.old - a.price));
    if (sort === "newest") sorted.sort((a, b) => b.id - a.id);
    return sorted;
  }, [category, color, gender, pricing, query, sort]);

  const reset = () => {
    setCategory("All");
    setSort("newest");
    setGender("All");
    setPricing("All");
    setColor("All");
    setQuery("");
  };

  const filters = (
    <VerticalFilters
      category={category}
      sort={sort}
      gender={gender}
      pricing={pricing}
      color={color}
      onCategory={setCategory}
      onSort={setSort}
      onGender={setGender}
      onPricing={setPricing}
      onColor={setColor}
      onReset={reset}
    />
  );

  const wishSx = {
    height: "36px",
    width: "36px",
    minHeight: "36px",
    backgroundColor: theme.palette.mode === "light" ? "white" : "#111C2D",
    boxShadow: "none",
    "&:hover": { backgroundColor: theme.palette.mode === "light" ? "white" : "#111C2D" },
  };

  return (
    <>
      <Box sx={{ display: { xs: "none", lg: "block" }, mb: 4 }}>
          <Card elevation={9} sx={{ p: 0, border: "none", position: "relative" }}>
            <Box sx={{ px: 3, py: 2 }}>
              <Stack direction="row" sx={{ alignItems: "center", width: "100%" }} spacing={1}>
                <Typography variant="subtitle1" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
                  Filter By:{" "}
                </Typography>
                <FilterMenuButton label="Sort By" open={Boolean(sortAnchor)} onClick={(event) => setSortAnchor(event.currentTarget)} />
                <Menu
                  id="sort-menu"
                  anchorEl={sortAnchor}
                  open={Boolean(sortAnchor)}
                  onClose={() => setSortAnchor(null)}
                  slotProps={{ list: { "aria-labelledby": "sort-button" } }}
                >
                  {SORTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <MenuItem
                        key={item.value}
                        selected={sort === item.value}
                        onClick={() => setSort(item.value)}
                        sx={{ mb: 1, mx: 1, borderRadius: RADIUS }}
                      >
                        <ListItemIcon sx={{ minWidth: "30px" }}>
                          <Icon stroke={1.5} size={19} />
                        </ListItemIcon>
                        <ListItemText primary={item.label} />
                      </MenuItem>
                    );
                  })}
                </Menu>
                <Divider orientation="vertical" variant="middle" flexItem />
                <FilterMenuButton label="Gender" open={Boolean(genderAnchor)} onClick={(event) => setGenderAnchor(event.currentTarget)} />
                <Menu
                  id="sort-menu"
                  anchorEl={genderAnchor}
                  open={Boolean(genderAnchor)}
                  onClose={() => setGenderAnchor(null)}
                  slotProps={{ list: { "aria-labelledby": "sort-button" } }}
                >
                  <RadioGroup value={gender}>
                    {GENDERS.map((item) => (
                      <MenuItem
                        key={item}
                        onClick={() => {
                          setGender(item);
                          setGenderAnchor(null);
                        }}
                        sx={{ mb: 1, mx: 1, borderRadius: RADIUS }}
                      >
                        <FormControlLabel value={item} control={<Radio checked={gender === item} />} label={item} />
                      </MenuItem>
                    ))}
                  </RadioGroup>
                </Menu>
                <Divider orientation="vertical" variant="middle" flexItem />
                <FilterMenuButton label="Pricing" open={Boolean(priceAnchor)} onClick={(event) => setPriceAnchor(event.currentTarget)} />
                <Menu
                  id="sort-menu"
                  anchorEl={priceAnchor}
                  open={Boolean(priceAnchor)}
                  onClose={() => setPriceAnchor(null)}
                  slotProps={{ list: { "aria-labelledby": "sort-button" } }}
                >
                  <RadioGroup value={pricing}>
                    {PRICES.map((item) => (
                      <MenuItem
                        key={item.value}
                        onClick={() => {
                          setPricing(item.value);
                          setPriceAnchor(null);
                        }}
                        sx={{ mb: 1, mx: 1, borderRadius: RADIUS }}
                      >
                        <FormControlLabel value={item.value} control={<Radio checked={pricing === item.value} />} label={item.label} />
                      </MenuItem>
                    ))}
                  </RadioGroup>
                </Menu>
                <Divider orientation="vertical" variant="middle" flexItem />
                <FilterMenuButton label="Colors" open={Boolean(colorAnchor)} onClick={(event) => setColorAnchor(event.currentTarget)} />
                <Menu
                  id="sort-menu"
                  anchorEl={colorAnchor}
                  open={Boolean(colorAnchor)}
                  onClose={() => setColorAnchor(null)}
                  slotProps={{ list: { "aria-labelledby": "sort-button" } }}
                >
                  <MenuItem onClick={() => setColorAnchor(null)}>
                    <ColorSwatches size={30} selected={color} onSelect={setColor} sx={{ gap: 2 }} />
                  </MenuItem>
                </Menu>
                <Box sx={{ ml: "auto !important" }}>
                  <Button variant="contained" onClick={reset}>
                    Reset Filters
                  </Button>
                </Box>
              </Stack>
            </Box>
          </Card>
      </Box>
      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        variant="temporary"
        sx={{ display: { lg: "none" }, zIndex: 1300, "& .MuiDrawer-paper": { width: 250 } }}
      >
        {filters}
      </Drawer>

      <Card elevation={9} sx={{ display: "flex", p: 0 }}>
        <Box sx={{ p: 3, flexGrow: 1, minWidth: 0 }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", pb: 3, gap: 2 }}>
            <Typography variant="h5" sx={{ display: { xs: "none", lg: "block" }, whiteSpace: "nowrap" }}>
              {products.length} Products
            </Typography>
            <Fab
              onClick={() => setDrawer((open) => !open)}
              color="primary"
              size="small"
              sx={{ display: { xs: "inline-flex", lg: "none" }, width: 30, height: 30, minHeight: 30, boxShadow: "none" }}
            >
              <IconMenu2 size={16} />
            </Fab>
            <Box sx={{ width: { xs: "100%", sm: 280 }, maxWidth: "100%" }}>
              <TextField
                id="outlined-search"
                placeholder="Search Product"
                size="small"
                type="search"
                variant="outlined"
                fullWidth
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <IconSearch size={14} />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Box>
          </Stack>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr", lg: "1fr 1fr 1fr 1fr" },
              gap: 3,
              alignItems: "stretch",
            }}
          >
            {products.length > 0 ? (
              products.map((product) => (
                <Box key={product.id} sx={{ display: "flex", alignItems: "stretch", minWidth: 0 }}>
                  {loading ? (
                    <Skeleton
                      variant="rectangular"
                      sx={{
                        width: "100%",
                        height: 300,
                        borderRadius: (t) =>
                          `${Number(t.shape.borderRadius) / 20}px`,
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        position: "relative",
                        overflow: "hidden",
                        width: "100%",
                        borderRadius: 0,
                        "&:hover .wishList": { right: "0 !important", visibility: "visible" },
                      }}
                    >
                      <Box
                        component={Link}
                        href={`/apps/ecommerce/detail2/${product.id}`}
                        sx={{ display: "block", textDecoration: "none" }}
                      >
                        <Box sx={{ width: "100%", height: 256, borderRadius: "18px", overflow: "hidden" }}>
                          <ShopCharacter kind={product.art} />
                        </Box>
                      </Box>
                      <Box
                        className="wishList"
                        sx={{
                          position: "absolute",
                          top: "37%",
                          right: "-100px",
                          transition: "all .3s ease-in-out",
                          visibility: "hidden",
                        }}
                      >
                        <Stack direction="row" spacing={2} sx={{ position: "absolute", bottom: "75px", right: "15px" }}>
                          <Tooltip title="Add To Favourites">
                            <Fab color="inherit" aria-label="Add To Favourites" onClick={() => setToast(true)} sx={wishSx}>
                              <IconHeart size={20} />
                            </Fab>
                          </Tooltip>
                          <Tooltip title="Add To Cart">
                            <Fab color="inherit" aria-label="Add To Cart" onClick={() => setToast(true)} sx={wishSx}>
                              <IconBasket size={20} />
                            </Fab>
                          </Tooltip>
                        </Stack>
                      </Box>
                      <Typography variant="h6" sx={{ my: 1 }}>
                        {product.title}
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                        <Box sx={{ color: "warning.main", display: "flex", alignItems: "center" }}>
                          <IconStarFilled size={16} />
                        </Box>
                        <Typography variant="h6" color="text.secondary">
                          4.8
                        </Typography>
                        <Typography color="text.secondary">({product.rating})</Typography>
                      </Stack>
                      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mt: 1 }}>
                        <Stack direction="row" sx={{ alignItems: "center" }}>
                          <Typography variant="h6">${product.price}</Typography>
                          <Typography color="text.secondary" sx={{ ml: 1 }}>
                            ${product.old}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Box>
                  )}
                </Box>
              ))
            ) : (
              <Box sx={{ gridColumn: "1 / -1" }}>
                <Box sx={{ textAlign: "center", mt: 6 }}>
                  <Box component="img" src="/images/products/empty-shopping-cart.svg" alt="cart" sx={{ width: 200, height: 200 }} />
                  <Typography variant="h2">There is no Product</Typography>
                  <Typography variant="h6" sx={{ mb: 3 }}>
                    The Product you are searching is no longer available.
                  </Typography>
                  <Button variant="contained" onClick={reset}>
                    Try Again
                  </Button>
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </Card>

      <Snackbar
        open={toast}
        autoHideDuration={1000}
        onClose={(_, reason) => {
          if (reason !== "clickaway") setToast(false);
        }}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="success" variant="filled" sx={{ width: "100%", color: "white" }}>
          Item Added to the Cart!!!
        </Alert>
      </Snackbar>
    </>
  );
}
