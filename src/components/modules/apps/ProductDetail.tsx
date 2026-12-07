"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControl,
  Grid,
  IconButton,
  LinearProgress,
  MenuItem,
  Rating,
  Select,
  Skeleton,
  Snackbar,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  IconCheck,
  IconChevronDown,
  IconMinus,
  IconPencil,
  IconPlus,
  IconStarFilled,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";
import { ShopCharacter } from "./shopCharacters";
import { PRODUCTS, colorChoices, galleryFor, getProduct } from "./ecommerceData";

const STAR_ROWS = [
  { stars: 1, count: 485, value: 45 },
  { stars: 2, count: 215, value: 25 },
  { stars: 3, count: 110, value: 20 },
  { stars: 4, count: 620, value: 80 },
  { stars: 5, count: 160, value: 12 },
];

function StarRow({ stars, value, count }: { stars: number; value: number; count: number }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "20px" }}>
      <Box sx={{ minWidth: 50 }}>
        <Typography variant="body2" color="textSecondary">
          {Math.round(stars)} Stars
        </Typography>
      </Box>
      <Box sx={{ width: "100%" }}>
        <LinearProgress variant="determinate" value={value} color="primary" sx={{ height: 6, borderRadius: 6 }} />
      </Box>
      <Typography variant="h6">({count})</Typography>
    </Box>
  );
}

function Gallery({ arts }: { arts: string[] }) {
  const [nav, setNav] = useState<{ nav1: Slider | null; nav2: Slider | null }>({ nav1: null, nav2: null });
  const slider1 = useRef<Slider | null>(null);
  const slider2 = useRef<Slider | null>(null);

  useEffect(() => {
    setNav({ nav1: slider1.current, nav2: slider2.current });
  }, []);

  return (
    <Box>
      <Slider asNavFor={nav.nav2 ?? undefined} ref={slider1}>
        {arts.map((art, index) => (
          <Box key={`main-${art}-${index}`}>
            <Box sx={{ borderRadius: "5px", overflow: "hidden", aspectRatio: "1 / 1" }}>
              <ShopCharacter kind={art} />
            </Box>
          </Box>
        ))}
      </Slider>
      <Slider
        asNavFor={nav.nav1 ?? undefined}
        ref={slider2}
        focusOnSelect
        infinite
        slidesToShow={Math.min(5, arts.length)}
        arrows={false}
        swipeToSlide
        slidesToScroll={1}
        centerMode
        className="centerThumb"
        speed={500}
      >
        {arts.map((art, index) => (
          <Box key={`thumb-${art}-${index}`} sx={{ p: 1, cursor: "pointer" }}>
            <Box
              data-thumb
              sx={{
                width: 72,
                height: 72,
                borderRadius: "5px",
                overflow: "hidden",
                mx: "auto",
              }}
            >
              <ShopCharacter kind={art} />
            </Box>
          </Box>
        ))}
      </Slider>
    </Box>
  );
}

function ProductInfo({
  id,
  onAdded,
}: {
  id: number;
  onAdded: () => void;
}) {
  const product = getProduct(id);
  const [color, setColor] = useState(product?.color ?? "");
  const [qty, setQty] = useState(1);
  const colors = useMemo(() => (product ? colorChoices(product) : []), [product]);

  useEffect(() => {
    setColor(product?.color ?? "");
    setQty(1);
  }, [product?.id, product?.color]);

  if (!product) {
    return <Box sx={{ p: 2 }}>No product</Box>;
  }

  return (
    <Box sx={{ p: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Chip label="In Stock" color="success" size="small" />
        <Typography color="textSecondary" variant="caption" sx={{ ml: 1, textTransform: "capitalize" }}>
          {product.category}
        </Typography>
      </Box>
      <Typography fontWeight={600} variant="h4" sx={{ mt: 1 }}>
        {product.title}
      </Typography>
      <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 1 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.
      </Typography>
      <Typography variant="h4" fontWeight={600} sx={{ mt: 2 }}>
        <Box component="small" sx={{ color: "text.secondary", textDecoration: "line-through" }}>
          ${product.old}
        </Box>{" "}
        ${product.price}
      </Typography>
      <Stack direction="row" sx={{ alignItems: "center", gap: "10px", mt: 2, pb: 3 }}>
        <Rating name="simple-controlled" size="small" value={product.rating} readOnly />
        <Typography component={Link} href="/" fontWeight={500} sx={{ textDecoration: "none", color: "primary.main" }}>
          236 reviews
        </Typography>
      </Stack>
      <Divider />
      <Stack direction="row" sx={{ py: 4, alignItems: "center" }}>
        <Typography variant="h6" sx={{ mr: 1 }}>
          Colors:
        </Typography>
        <Box>
          {colors.map((swatch) => (
            <IconButton
              key={swatch}
              color="primary"
              size="small"
              onClick={() => setColor(swatch)}
              sx={{
                transition: "0.1s ease-in",
                scale: color === swatch ? "0.9" : "0.7",
                backgroundColor: swatch,
                color: "#fff",
                "&:hover": { backgroundColor: swatch, opacity: 0.7 },
              }}
            >
              {color === swatch ? <IconCheck size="1.1rem" /> : null}
            </IconButton>
          ))}
        </Box>
      </Stack>
      <Stack direction="row" sx={{ alignItems: "center", pb: 5 }}>
        <Typography variant="h6" sx={{ mr: 4 }}>
          QTY:
        </Typography>
        <ButtonGroup size="small" color="secondary" aria-label="small button group">
          <Button onClick={() => setQty((value) => (value < 2 ? value : value - 1))}>
            <IconMinus size="1.1rem" />
          </Button>
          <Button>{qty}</Button>
          <Button onClick={() => setQty((value) => value + 1)}>
            <IconPlus size="1.1rem" />
          </Button>
        </ButtonGroup>
      </Stack>
      <Divider />
      <Grid container spacing={2} sx={{ mt: 3 }}>
        <Grid size={{ xs: 12, lg: 4, md: 6 }}>
          <Button
            color="primary"
            size="large"
            fullWidth
            component={Link}
            variant="contained"
            href="/apps/ecommerce/checkout"
            onClick={onAdded}
            sx={{ borderRadius: "25px", textTransform: "none", boxShadow: "none" }}
          >
            Buy Now
          </Button>
        </Grid>
        <Grid size={{ xs: 12, lg: 4, md: 6 }}>
          <Button
            color="error"
            size="large"
            fullWidth
            variant="contained"
            onClick={onAdded}
            sx={{ borderRadius: "25px", textTransform: "none", boxShadow: "none" }}
          >
            Add to Cart
          </Button>
        </Grid>
      </Grid>
      <Typography color="textSecondary" variant="body1" sx={{ mt: 4 }}>
        Dispatched in 2-3 weeks
      </Typography>
      <Typography component={Link} href="/" fontWeight={500} sx={{ textDecoration: "none", color: "primary.main" }}>
        Why the longer time for delivery?
      </Typography>
    </Box>
  );
}

function ProductDesc() {
  const [tab, setTab] = useState(0);

  return (
    <Card variant="outlined" sx={{ borderRadius: "18px", borderColor: "divider", overflow: "hidden" }}>
      <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
        <Box sx={{ borderBottom: 1, borderColor: "grey.100" }}>
          <Tabs
            value={tab}
            onChange={(_, value) => setTab(value)}
            aria-label="basic tabs example"
            textColor="primary"
            allowScrollButtonsMobile
            scrollButtons
            indicatorColor="primary"
          >
            <Tab label="Description" id="simple-tab-0" aria-controls="simple-tabpanel-0" sx={{ textTransform: "capitalize" }} />
            <Tab label="Reviews" id="simple-tab-1" aria-controls="simple-tabpanel-1" sx={{ textTransform: "capitalize" }} />
          </Tabs>
        </Box>

        {tab === 0 ? (
          <Box role="tabpanel" id="simple-tabpanel-0" aria-labelledby="simple-tab-0" sx={{ pt: 3 }}>
            <Typography variant="h5">
              Sed at diam elit. Vivamus tortor odio, pellentesque eu tincidunt a, aliquet sit amet lorem pellentesque eu
              tincidunt a, aliquet sit amet lorem.
            </Typography>
            <Typography color="textSecondary" sx={{ mt: 4 }}>
              Cras eget elit semper, congue sapien id, pellentesque diam. Nulla faucibus diam nec fermentum ullamcorper.
              Praesent sed ipsum ut augue vestibulum malesuada. Duis vitae volutpat odio. Integer sit amet elit ac justo
              sagittis dignissim.
            </Typography>
            <Typography fontWeight={400} sx={{ mt: 4 }}>
              Vivamus quis metus in nunc semper efficitur eget vitae diam. Proin justo diam, venenatis sit amet eros in,
              iaculis auctor magna. Pellentesque sit amet accumsan urna, sit amet pretium ipsum. Fusce condimentum
              venenatis mauris et luctus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia
              curae;
            </Typography>
          </Box>
        ) : (
          <Box role="tabpanel" id="simple-tabpanel-1" aria-labelledby="simple-tab-1" sx={{ pt: 3 }}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, lg: 4 }}>
                <Card variant="outlined" sx={{ height: "100%", p: 3, borderRadius: "18px" }}>
                  <Stack spacing={2} sx={{ height: "100%", alignItems: "center", justifyContent: "center" }}>
                    <Typography variant="subtitle1">Average Rating</Typography>
                    <Typography variant="h1" color="primary" fontWeight={600}>
                      4/5
                    </Typography>
                    <Rating name="rate" value={4} readOnly />
                  </Stack>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, lg: 4 }}>
                <Card variant="outlined" sx={{ p: 3, borderRadius: "18px" }}>
                  <Grid container spacing={2} sx={{ alignItems: "center", justifyContent: "space-between" }}>
                    {STAR_ROWS.map((row) => (
                      <Grid key={row.stars} size={12}>
                        <StarRow stars={row.stars} value={row.value} count={row.count} />
                      </Grid>
                    ))}
                  </Grid>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, lg: 4 }}>
                <Card variant="outlined" sx={{ height: "100%", p: 3, borderRadius: "18px" }}>
                  <Stack spacing={2} sx={{ height: "100%", alignItems: "center", justifyContent: "center" }}>
                    <Button variant="outlined" size="large" startIcon={<IconPencil size={18} />} sx={{ textTransform: "none", borderRadius: "25px" }}>
                      Write an Review
                    </Button>
                  </Stack>
                </Card>
              </Grid>
            </Grid>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

function RelatedProducts({
  currentId,
  detailHref,
  title = "Related Products",
  titleSx,
}: {
  currentId: number;
  detailHref: string;
  title?: string;
  titleSx?: object;
}) {
  const related = PRODUCTS.filter((item) => item.related && item.id !== currentId);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, [currentId]);

  return (
    <Box>
      <Typography variant="h4" fontWeight={600} sx={{ mb: 2, mt: 5, ...titleSx }}>
        {title}
      </Typography>
      <Grid container spacing={3}>
        {related.map((item) => (
          <Grid key={item.id} size={{ xs: 12, lg: 3, sm: 4 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <BlankCard sx={{ p: 0, width: "100%" }} className="hoverCard">
              <Typography component={Link} href={`${detailHref}/${item.id}`} sx={{ display: "block" }}>
                {loading ? (
                  <Skeleton variant="rectangular" animation="wave" sx={{ width: "100%", height: 270 }} />
                ) : (
                  <Box sx={{ height: 268, overflow: "hidden" }}>
                    <ShopCharacter kind={item.art} />
                  </Box>
                )}
              </Typography>
              <CardContent sx={{ p: 3, pt: 2 }}>
                <Typography fontWeight={600}>{item.title}</Typography>
                <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mt: 1 }}>
                  <Stack direction="row" sx={{ alignItems: "center" }}>
                    <Typography variant="h5">${item.price}</Typography>
                    <Typography color="GrayText" sx={{ ml: 1, textDecoration: "line-through" }}>
                      ${item.old}
                    </Typography>
                  </Stack>
                  <Rating name="read-only" size="small" value={item.rating} readOnly />
                </Stack>
              </CardContent>
            </BlankCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default function ProductDetail({ id, variant }: { id: number; variant: "v1" | "v2" }) {
  const product = getProduct(id);
  const [toast, setToast] = useState(false);
  const detailHref = variant === "v2" ? "/apps/ecommerce/detail2" : "/apps/ecommerce/detail";
  const arts = product ? galleryFor(product) : ["teddy", "dino", "angel", "laptop", "console", "headphones", "dress"];

  if (variant === "v2") {
    return <DetailV2 id={id} arts={arts} detailHref={detailHref} toast={toast} setToast={setToast} />;
  }

  return (
    <>
      <Grid container spacing={3} sx={{ maxWidth: { lg: "1055px", xl: "1200px" } }}>
        <Grid size={{ xs: 12, sm: 12, lg: 12 }}>
          <Card variant="outlined" sx={{ borderRadius: "18px", borderColor: "divider", overflow: "hidden", p: 0 }}>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 12, lg: 6 }}>
                  <Gallery arts={arts} />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, lg: 6 }}>
                  <ProductInfo id={id} onAdded={() => setToast(true)} />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, lg: 12 }}>
          <ProductDesc />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, lg: 12 }}>
          <RelatedProducts currentId={id} detailHref={detailHref} />
        </Grid>
      </Grid>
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

const REVIEW_QUOTES = [
  {
    name: "Brooklyn Simmons",
    quote: "We're loving it. This is simply unbelievable! I like it more and more each day because it makes my life a lot easier.",
  },
  {
    name: "Ralph Edwards",
    quote:
      "I'd be lost without it. It's incredible. It's is the real deal! Since I invested in it I made over 100,000 dollars profits.",
  },
  {
    name: "Savannah Nguyen",
    quote: "I STRONGLY recommend it to EVERYONE interested in running a successful online business!",
  },
];

function DescAccordion() {
  const [expanded, setExpanded] = useState<false | string>(false);

  return (
    <>
      <Accordion expanded={expanded === "panel1"} onChange={(_, open) => setExpanded(open ? "panel1" : false)} sx={{ boxShadow: "none" }}>
        <AccordionSummary expandIcon={<IconChevronDown size={18} />} aria-controls="panel1bh-content" id="panel1bh-header">
          <Typography variant="h5" sx={{ width: "33%", flexShrink: 0 }}>
            Description
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="h5">
            Sed at diam elit. Vivamus tortor odio, pellentesque eu tincidunt a, aliquet sit amet lorem pellentesque eu tincidunt a, aliquet sit amet
            lorem.
          </Typography>
          <Typography color="textSecondary" sx={{ mt: 4 }}>
            Cras eget elit semper, congue sapien id, pellentesque diam. Nulla faucibus diam nec fermentum ullamcorper. Praesent sed ipsum ut augue
            vestibulum malesuada. Duis vitae volutpat odio. Integer sit amet elit ac justo sagittis dignissim.
          </Typography>
          <Typography color="textSecondary" variant="body1" fontWeight={400} sx={{ mt: 4 }}>
            Vivamus quis metus in nunc semper efficitur eget vitae diam. Proin justo diam, venenatis sit amet eros in, iaculis auctor magna.
            Pellentesque sit amet accumsan urna, sit amet pretium ipsum. Fusce condimentum venenatis mauris et luctus. Vestibulum ante ipsum primis in
            faucibus orci luctus et ultrices posuere cubilia curae;
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === "panel2"} onChange={(_, open) => setExpanded(open ? "panel2" : false)} sx={{ boxShadow: "none" }}>
        <AccordionSummary expandIcon={<IconChevronDown size={18} />} aria-controls="panel2bh-content" id="panel2bh-header">
          <Typography variant="h5" sx={{ width: "33%", flexShrink: 0 }}>
            87 Reviews
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={3}>
            {REVIEW_QUOTES.map((review) => (
              <Grid key={review.name} size={12}>
                <Box sx={{ backgroundColor: "grey.200", px: 3, py: 2 }}>
                  <Rating name="read-only" size="small" value={4} readOnly />
                  <Typography variant="h5" sx={{ mt: "4px" }}>
                    {review.name}
                  </Typography>
                  <Typography variant="subtitle1">{`"${review.quote}"`}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </AccordionDetails>
      </Accordion>
    </>
  );
}

function ProductInfoV2({ id, onAdded }: { id: number; onAdded: () => void }) {
  const product = getProduct(id);
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("10");
  const [color, setColor] = useState("10");

  useEffect(() => {
    setQty(1);
    setSize("10");
    setColor("10");
  }, [product?.id]);

  if (!product) {
    return <Box sx={{ p: 2 }}>No product</Box>;
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography fontWeight={600} variant="h2">
        {product.title}
      </Typography>
      <Stack direction="row" spacing={1} sx={{ mt: 1, alignItems: "center" }}>
        <Box sx={{ color: "warning.main", display: "flex", alignItems: "center" }}>
          <IconStarFilled size={16} />
        </Box>
        <Typography variant="h6" color="textSecondary">
          {product.rating}
        </Typography>
        <Typography color="textSecondary" variant="subtitle1" sx={{ fontSize: "16px" }}>
          ( 87 reviews)
        </Typography>
      </Stack>
      <Typography variant="subtitle1" color="text.secondary" sx={{ fontSize: "16px", mt: 1 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.
      </Typography>
      <Typography
        variant="subtitle1"
        sx={{ my: 2, fontSize: "21px", fontWeight: 600, display: "flex", alignItems: "center", gap: 2 }}
      >
        <Box component="div" sx={{ fontSize: "21px", textDecoration: "line-through", color: "text.secondary" }}>
          ${product.old}
        </Box>{" "}
        ${product.price}
      </Typography>
      <Divider />
      <Stack direction="row" sx={{ pt: 4, alignItems: "center" }}>
        <Typography variant="h6" sx={{ mr: 1, width: 80 }}>
          Size:
        </Typography>
        <Box sx={{ width: "100%" }}>
          <FormControl fullWidth>
            <Select labelId="size-select-label" id="size-select" value={size} onChange={(e) => setSize(String(e.target.value))}>
              <MenuItem value="10">Small</MenuItem>
              <MenuItem value="20">Medium</MenuItem>
              <MenuItem value="30">Large</MenuItem>
              <MenuItem value="40">x- Large</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Stack>
      <Stack direction="row" sx={{ pt: 2, alignItems: "center" }}>
        <Typography variant="h6" sx={{ mr: 1, width: 80 }}>
          Colors:
        </Typography>
        <Box sx={{ width: "100%" }}>
          <FormControl fullWidth>
            <Select labelId="color-select-label" id="color-select" value={color} onChange={(e) => setColor(String(e.target.value))}>
              <MenuItem value="10">Red</MenuItem>
              <MenuItem value="20">Yellow</MenuItem>
              <MenuItem value="30">Brown</MenuItem>
              <MenuItem value="40">Green</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Stack>
      <Stack direction="row" sx={{ pt: 2, pb: 3, alignItems: "center" }}>
        <Typography variant="h6" sx={{ width: 80 }}>
          QTY:
        </Typography>
        <Box>
          <ButtonGroup color="secondary" aria-label="small button group">
            <Button onClick={() => setQty((value) => (value < 2 ? value : value - 1))}>
              <IconMinus size="1.1rem" />
            </Button>
            <Button>{qty}</Button>
            <Button onClick={() => setQty((value) => value + 1)}>
              <IconPlus size="1.1rem" />
            </Button>
          </ButtonGroup>
        </Box>
      </Stack>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Button
            color="primary"
            size="large"
            fullWidth
            component={Link}
            variant="outlined"
            href="/apps/ecommerce/checkout"
            onClick={onAdded}
            sx={{ borderRadius: "25px", textTransform: "none", boxShadow: "none" }}
          >
            Add to Wishlist
          </Button>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Button
            color="primary"
            size="large"
            fullWidth
            variant="contained"
            onClick={onAdded}
            sx={{ borderRadius: "25px", textTransform: "none", boxShadow: "none" }}
          >
            Add to Cart
          </Button>
        </Grid>
      </Grid>
      <Divider />
      <DescAccordion />
    </Box>
  );
}

function DetailV2({
  id,
  arts,
  detailHref,
  toast,
  setToast,
}: {
  id: number;
  arts: string[];
  detailHref: string;
  toast: boolean;
  setToast: (value: boolean) => void;
}) {
  return (
    <>
      <Grid container spacing={3} sx={{ maxWidth: { lg: "1055px", xl: "1200px" } }}>
        <Grid size={{ xs: 12, sm: 12, lg: 12 }}>
          <BlankCard sx={{ p: 0, overflow: "hidden" }}>
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 12, lg: 6 }}>
                  <Gallery arts={arts} />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, lg: 6 }}>
                  <ProductInfoV2 id={id} onAdded={() => setToast(true)} />
                </Grid>
              </Grid>
            </Box>
          </BlankCard>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, lg: 12 }}>
          <RelatedProducts currentId={id} detailHref={detailHref} title="You might also like" titleSx={{ mb: 4, mt: 7 }} />
        </Grid>
      </Grid>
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
