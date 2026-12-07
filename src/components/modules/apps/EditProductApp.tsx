"use client";

import { useCallback, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Autocomplete,
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  Radio,
  RadioGroup,
  Rating,
  Slider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  IconBold,
  IconCircle,
  IconCode,
  IconH1,
  IconItalic,
  IconLink,
  IconList,
  IconListNumbers,
  IconMinus,
  IconPlus,
  IconQuote,
  IconRefresh,
  IconStrikethrough,
  IconX,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

type VariationRow = { id: number; type: string; value: string };

type ReviewRow = {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
};

const CATEGORY_OPTIONS = [
  "Computer",
  "Watches",
  "Headphones",
  "Beauty",
  "Fashion",
  "Footwear",
];

const TAG_OPTIONS = ["Trending", "Headphones", "New", "smartphone", "laptop"];

const STATUS_OPTIONS = ["Published", "Draft", "Scheduled", "Inactive"];

const TAX_OPTIONS = ["Tax Free", "Taxable Goods", "Downloadable Products"];

const TEMPLATE_OPTIONS = ["Default Template", "Fashion", "Electronics", "Furniture"];

const VARIATION_TYPES = ["XS", "SM", "MD", "LG", "XL", "XXL"];

const REVIEWS: ReviewRow[] = [
  {
    id: 1,
    name: "Sunil Joshi",
    avatar: "/images/profile/user-1.png",
    rating: 5,
    comment: "I like this design",
    date: "1 day ago",
  },
  {
    id: 2,
    name: "Mark Richard",
    avatar: "/images/profile/user-2.png",
    rating: 4,
    comment:
      "Awesome quality with great materials used, but could be more comfortable",
    date: "11:20 PM",
  },
  {
    id: 3,
    name: "Hanry Lord",
    avatar: "/images/profile/user-3.png",
    rating: 5,
    comment: "This is the best product I have ever used.",
    date: "Today",
  },
  {
    id: 4,
    name: "Britny Cox",
    avatar: "/images/profile/user-4.png",
    rating: 5,
    comment: "Beautifully crafted. Worth every penny.",
    date: "Today",
  },
  {
    id: 5,
    name: "Olvin wild",
    avatar: "/images/profile/user-5.png",
    rating: 4,
    comment: "Beautifully crafted. Worth every penny.",
    date: "Yesterday",
  },
  {
    id: 6,
    name: "Dan wilsed",
    avatar: "/images/profile/user-1.png",
    rating: 5,
    comment: "Beautifully crafted. Worth every penny.",
    date: "12:00 PM",
  },
  {
    id: 7,
    name: "Jon Miller",
    avatar: "/images/profile/user-2.png",
    rating: 4,
    comment: "Beautifully crafted. Worth every penny.",
    date: "1 May 2025",
  },
  {
    id: 8,
    name: "Anaa Crown",
    avatar: "/images/profile/user-3.png",
    rating: 4,
    comment: "Beautifully crafted. Worth every penny.",
    date: "25 April 2025",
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
        px: { xs: 3, sm: "25px" },
        pt: "30px",
        pb: "20px",
        mb: "30px",
        boxShadow: (t) =>
          t.palette.mode === "dark"
            ? "0 2px 6px rgba(0,0,0,.35)"
            : "0 2px 6px rgba(37,83,185,.1)",
      }}
    >
      <Typography variant="h4" fontWeight={600} sx={{ mb: 0 }}>
        Edit Product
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
          "& .MuiBreadcrumbs-ol": { alignItems: "center" },
          "& .MuiTypography-root": { fontSize: "0.875rem", fontWeight: 400 },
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
        <Typography color="textPrimary">Edit Product</Typography>
      </Breadcrumbs>
    </Box>
  );
}

function FieldLabel({
  children,
  required,
  sx,
}: {
  children: React.ReactNode;
  required?: boolean;
  sx?: object;
}) {
  return (
    <Typography
      component="label"
      sx={{
        display: "block",
        fontWeight: 600,
        fontSize: "0.875rem",
        lineHeight: 1.75,
        mb: "5px",
        mt: "25px",
        ...sx,
      }}
    >
      {children}
      {required ? (
        <Box component="span" sx={{ color: "error.main", ml: 0.25 }}>
          *
        </Box>
      ) : null}
    </Typography>
  );
}

function HelperText({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      variant="caption"
      color="textSecondary"
      sx={{ display: "block", mt: 1, fontSize: "0.75rem", lineHeight: "1rem" }}
    >
      {children}
    </Typography>
  );
}

function CardSection({
  title,
  children,
  titleAdornment,
  hideTitle,
}: {
  title: string;
  children: React.ReactNode;
  titleAdornment?: React.ReactNode;
  hideTitle?: boolean;
}) {
  return (
    <BlankCard>
      <Box sx={{ p: 3 }}>
        {!hideTitle ? (
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <Typography variant="h5" fontWeight={600}>
              {title}
            </Typography>
            {titleAdornment}
          </Stack>
        ) : null}
        {children}
      </Box>
    </BlankCard>
  );
}

function Dropzone({
  compact,
  onFiles,
}: {
  compact?: boolean;
  onFiles: (files: File[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = useCallback(
    (list: FileList | null) => {
      if (!list?.length) return;
      onFiles(Array.from(list));
    },
    [onFiles]
  );

  return (
    <Box
      onDragEnter={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      onClick={() => inputRef.current?.click()}
      sx={{
        mt: compact ? 0 : 3,
        fontSize: 12,
        bgcolor: dragging ? "primary.light" : "primary.light",
        color: "primary.main",
        py: compact ? "30px" : "40px",
        px: "30px",
        textAlign: "center",
        border: "1px dashed",
        borderColor: "primary.main",
        borderRadius: "18px",
        cursor: "pointer",
        transition: "background-color .15s ease",
        "&:hover": { bgcolor: "primary.light" },
      }}
    >
      <input
        ref={inputRef}
        type="file"
        multiple={!compact}
        accept="image/png,image/jpeg,image/jpg"
        hidden
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <Typography sx={{ fontSize: 12, color: "primary.main" }}>
        Drag &apos;n&apos; drop some files here, or click to select files
      </Typography>
    </Box>
  );
}

function DescriptionEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const editorRef = useRef<HTMLDivElement>(null);

  const exec = (command: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    onChange(editorRef.current?.innerHTML ?? "");
  };

  const tools: { label: string; icon: React.ReactNode; onClick: () => void }[] =
    [
      {
        label: "Heading",
        icon: <IconH1 size={16} />,
        onClick: () => exec("formatBlock", "h2"),
      },
      { label: "Bold", icon: <IconBold size={16} />, onClick: () => exec("bold") },
      {
        label: "Italic",
        icon: <IconItalic size={16} />,
        onClick: () => exec("italic"),
      },
      {
        label: "Strikethrough",
        icon: <IconStrikethrough size={16} />,
        onClick: () => exec("strikeThrough"),
      },
      {
        label: "Ordered list",
        icon: <IconListNumbers size={16} />,
        onClick: () => exec("insertOrderedList"),
      },
      {
        label: "Bulleted list",
        icon: <IconList size={16} />,
        onClick: () => exec("insertUnorderedList"),
      },
      {
        label: "Blockquote",
        icon: <IconQuote size={16} />,
        onClick: () => exec("formatBlock", "blockquote"),
      },
      {
        label: "Code",
        icon: <IconCode size={16} />,
        onClick: () => exec("formatBlock", "pre"),
      },
      {
        label: "Horizontal line",
        icon: <IconMinus size={16} />,
        onClick: () => exec("insertHorizontalRule"),
      },
      {
        label: "Link",
        icon: <IconLink size={16} />,
        onClick: () => {
          const url = window.prompt("Enter URL");
          if (url) exec("createLink", url);
        },
      },
      {
        label: "Undo",
        icon: <IconRefresh size={16} />,
        onClick: () => exec("undo"),
      },
      {
        label: "Clear",
        icon: <IconX size={16} />,
        onClick: () => exec("removeFormat"),
      },
    ];

  return (
    <Box
      sx={{
        border: "1px solid",
        borderColor: "#DFE5EF",
        borderRadius: "18px",
        overflow: "hidden",
        "&:focus-within": { borderColor: "primary.main" },
      }}
    >
      <Stack
        direction="row"
        sx={{
          flexWrap: "wrap",
          gap: 0.25,
          px: 1,
          py: 0.75,
          borderBottom: "1px solid",
          borderColor: "#DFE5EF",
          bgcolor: "background.paper",
        }}
      >
        {tools.map((t) => (
          <IconButton
            key={t.label}
            size="small"
            aria-label={t.label}
            onClick={t.onClick}
            sx={{ borderRadius: "8px", color: "text.secondary" }}
          >
            {t.icon}
          </IconButton>
        ))}
      </Stack>
      <Box
        ref={editorRef}
        contentEditable
        role="textbox"
        aria-label="Type here..."
        suppressContentEditableWarning
        onInput={() => onChange(editorRef.current?.innerHTML ?? "")}
        data-placeholder={!value ? "Type here..." : undefined}
        sx={{
          minHeight: 160,
          px: 2,
          py: 1.5,
          outline: "none",
          fontSize: "0.875rem",
          lineHeight: 1.6,
          "&[data-placeholder]:empty:before": {
            content: "attr(data-placeholder)",
            color: "text.disabled",
          },
        }}
      />
    </Box>
  );
}

function SalesStatsCard() {
  const theme = useTheme();
  const primary = theme.palette.primary.main;

  const options: any = {
    chart: {
      type: "bar",
      fontFamily: "'Plus Jakarta Sans', sans-serif;",
      foreColor: "#adb0bb",
      toolbar: { show: false },
      sparkline: { enabled: true },
      height: 85,
    },
    colors: [primary],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "55%",
        borderRadius: 4,
        borderRadiusApplication: "end",
      },
    },
    stroke: { show: false },
    dataLabels: { enabled: false },
    legend: { show: false },
    grid: { show: false },
    xaxis: {
      labels: { show: false },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: { show: false },
    tooltip: {
      theme: theme.palette.mode === "dark" ? "dark" : "light",
      fillSeriesColor: false,
    },
  };

  const series = [
    {
      name: "Sales",
      data: [18, 28, 22, 35, 30, 42, 38, 48, 40, 52, 45, 58],
    },
  ];

  return (
    <BlankCard>
      <Box sx={{ p: 3 }}>
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between", mb: 1 }}
        >
          <Typography
            variant="h5"
            sx={{ fontWeight: 500, mb: 1 }}
          >
            $2,420
          </Typography>
          <Chip
            label="+2.6%"
            size="small"
            sx={{
              height: 24,
              bgcolor: "success.main",
              color: "#fff",
              fontWeight: 600,
              fontSize: "0.75rem",
            }}
          />
        </Stack>
        <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
          Average Daily Sales
        </Typography>
        <Box sx={{ height: 85, mt: 2 }}>
          <Chart options={options} series={series} type="bar" width={"100%"} height={85} />
        </Box>
        <Typography
          variant="caption"
          color="textSecondary"
          sx={{ display: "block", mt: 1, fontSize: "0.75rem" }}
        >
          Sales performance over the last 12 days.
        </Typography>
      </Box>
    </BlankCard>
  );
}

function CustomerReviewsCard() {
  return (
    <CardSection title="Customer Reviews">
      <Box sx={{ width: "100%", overflowX: "auto" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ pl: 0 }}>
                <Typography variant="h6" fontWeight={600}>
                  Customer
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="h6" fontWeight={600}>
                  Comment
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Typography variant="h6" fontWeight={600} sx={{ textAlign: "right" }}>
                  Date
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {REVIEWS.map((review) => (
              <TableRow key={review.id}>
                <TableCell sx={{ pl: 0, verticalAlign: "top" }}>
                  <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                    <Avatar
                      src={review.avatar}
                      alt={review.name}
                      sx={{ width: 35, height: 35 }}
                    />
                    <Box>
                      <Typography variant="h6" fontWeight={600}>
                        {review.name}
                      </Typography>
                      <Rating
                        value={review.rating}
                        readOnly
                        size="small"
                        sx={{ fontSize: "1.125rem", mt: 0.25 }}
                      />
                    </Box>
                  </Stack>
                </TableCell>
                <TableCell sx={{ verticalAlign: "top" }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.primary",
                      fontSize: 14,
                      fontWeight: 400,
                      whiteSpace: "normal",
                      maxWidth: { xs: 150, lg: 350 },
                    }}
                  >
                    {review.comment}
                  </Typography>
                </TableCell>
                <TableCell align="right" sx={{ verticalAlign: "top" }}>
                  <Typography
                    variant="caption"
                    color="textSecondary"
                    sx={{ textAlign: "right", display: "block" }}
                  >
                    {review.date}
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </CardSection>
  );
}

export default function EditProductApp() {
  const [name, setName] = useState("Sample Product");
  const [description, setDescription] = useState("");
  const [mediaFiles, setMediaFiles] = useState<File[]>([]);
  const [thumbnailUrl, setThumbnailUrl] = useState("/images/products/product-1.jpg");
  const thumbnailInputRef = useRef<HTMLInputElement>(null);
  const [variations, setVariations] = useState<VariationRow[]>([
    { id: 1, type: "LG", value: "32" },
  ]);
  const [price, setPrice] = useState("199.99");
  const [discountType, setDiscountType] = useState("percentage");
  const [discountPercent, setDiscountPercent] = useState(30);
  const [taxClass, setTaxClass] = useState("Tax Free");
  const [vat, setVat] = useState("40");
  const [status, setStatus] = useState("Scheduled");
  const [categories, setCategories] = useState<string[]>(["Computer", "Watches"]);
  const [tags, setTags] = useState<string[]>(["Trending", "Headphones"]);
  const [template, setTemplate] = useState("Fashion");

  const statusDotColor =
    status === "Published"
      ? "success.main"
      : status === "Scheduled"
        ? "secondary.main"
        : status === "Draft"
          ? "warning.main"
          : "error.main";

  const addVariation = () => {
    setVariations((rows) => [
      ...rows,
      { id: Date.now(), type: "LG", value: "" },
    ]);
  };

  const removeVariation = (id: number) => {
    setVariations((rows) =>
      rows.length <= 1 ? rows : rows.filter((r) => r.id !== id)
    );
  };

  const updateVariation = (id: number, patch: Partial<VariationRow>) => {
    setVariations((rows) =>
      rows.map((r) => (r.id === id ? { ...r, ...patch } : r))
    );
  };

  const handleThumbnailChange = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setThumbnailUrl(url);
  };

  return (
    <Box>
      <PageHeader />

      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <Grid container spacing={3}>
          {/* Left column */}
          <Grid size={{ xs: 12, lg: 8 }}>
            <Stack spacing={3}>
              <CardSection title="General">
                <FieldLabel required sx={{ mt: 0 }}>
                  Product Name
                </FieldLabel>
                <TextField
                  fullWidth
                  placeholder="Product Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  slotProps={{ htmlInput: { "aria-label": "Product Name *" } }}
                />
                <HelperText>
                  A product name is required and recommended to be unique.
                </HelperText>

                <FieldLabel>Description</FieldLabel>
                <DescriptionEditor
                  value={description}
                  onChange={setDescription}
                />
                <HelperText>
                  Set a description to the product for better visibility.
                </HelperText>
              </CardSection>

              <CardSection title="Media">
                <Dropzone
                  onFiles={(files) =>
                    setMediaFiles((prev) => [...prev, ...files])
                  }
                />
                <Typography
                  variant="h6"
                  fontWeight={600}
                  sx={{ mt: 2, fontSize: 15 }}
                >
                  Files :
                </Typography>
                {mediaFiles.length > 0 ? (
                  <Stack spacing={0.5} sx={{ mt: 1 }}>
                    {mediaFiles.map((f, i) => (
                      <Typography
                        key={`${f.name}-${i}`}
                        variant="body2"
                        color="textSecondary"
                      >
                        {f.name}
                      </Typography>
                    ))}
                  </Stack>
                ) : null}
              </CardSection>

              <CardSection title="Variation">
                <FieldLabel sx={{ mt: 0 }}>Add Product Variations</FieldLabel>
                {variations.map((row) => (
                  <Grid key={row.id} container spacing={3} sx={{ mb: 2 }}>
                    <Grid size={{ xs: 12, lg: 4 }}>
                      <TextField
                        select
                        fullWidth
                        value={row.type}
                        onChange={(e) =>
                          updateVariation(row.id, { type: e.target.value })
                        }
                        slotProps={{ htmlInput: { "aria-label": "LG" } }}
                      >
                        {VARIATION_TYPES.map((t) => (
                          <MenuItem key={t} value={t}>
                            {t}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, lg: 4 }}>
                      <TextField
                        fullWidth
                        placeholder="Variations"
                        value={row.value}
                        onChange={(e) =>
                          updateVariation(row.id, { value: e.target.value })
                        }
                        slotProps={{
                          htmlInput: { "aria-label": "Variations" },
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, lg: 4 }}>
                      <Button
                        aria-label="delete"
                        color="error"
                        onClick={() => removeVariation(row.id)}
                        sx={{
                          bgcolor: "#ffede9",
                          color: "error.main",
                          minWidth: 48,
                          "&:hover": {
                            bgcolor: "error.main",
                            color: "#fff",
                          },
                        }}
                      >
                        <IconX size={18} />
                      </Button>
                    </Grid>
                  </Grid>
                ))}
                <Button
                  color="primary"
                  startIcon={<IconPlus size={18} />}
                  onClick={addVariation}
                  sx={{
                    bgcolor: "primary.light",
                    color: "primary.main",
                    "&:hover": {
                      bgcolor: "primary.main",
                      color: "#fff",
                    },
                  }}
                >
                  Add another variations
                </Button>
              </CardSection>

              <CardSection title="Pricing">
                <FieldLabel required sx={{ mt: 0 }}>
                  Base Price
                </FieldLabel>
                <TextField
                  fullWidth
                  placeholder="Product Price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  slotProps={{ htmlInput: { "aria-label": "Base Price *" } }}
                />
                <HelperText>Set the product price.</HelperText>

                <FieldLabel required>Discount Type</FieldLabel>
                <RadioGroup
                  row
                  value={discountType}
                  onChange={(e) => setDiscountType(e.target.value)}
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 3,
                    width: "100%",
                  }}
                >
                  {[
                    { value: "no_discount", label: "No Discount" },
                    { value: "percentage", label: "Percentage %" },
                    { value: "fixed", label: "Fixed Price" },
                  ].map((opt) => (
                    <Box
                      key={opt.value}
                      sx={{
                        flexGrow: 1,
                        px: 2,
                        py: 1,
                        border: "1px dashed #e5eaef",
                        textAlign: "center",
                        borderRadius: "12px",
                      }}
                    >
                      <FormControlLabel
                        value={opt.value}
                        control={<Radio />}
                        label={opt.label}
                        sx={{
                          m: 0,
                          width: "100%",
                          justifyContent: "center",
                        }}
                      />
                    </Box>
                  ))}
                </RadioGroup>

                {discountType === "percentage" ? (
                  <Box sx={{ mt: 1 }}>
                    <FieldLabel required>Set Discount Percentage</FieldLabel>
                    <Slider
                      aria-label="Volume"
                      value={discountPercent}
                      onChange={(_, v) =>
                        setDiscountPercent(typeof v === "number" ? v : v[0])
                      }
                      valueLabelDisplay="auto"
                      sx={{
                        color: "primary.main",
                        height: 4,
                        "& .MuiSlider-rail": {
                          height: 9,
                          borderRadius: 9,
                          opacity: 1,
                          bgcolor: "#f0f5f9",
                        },
                        "& .MuiSlider-track": {
                          height: 9,
                          borderRadius: 9,
                        },
                        "& .MuiSlider-thumb": {
                          width: 23,
                          height: 23,
                          borderRadius: "50%",
                        },
                      }}
                    />
                    <HelperText>
                      Set a percentage discount to be applied on this product.
                    </HelperText>
                  </Box>
                ) : null}

                <Grid container spacing={3} sx={{ mt: 0 }}>
                  <Grid size={{ xs: 12, lg: 6 }}>
                    <FieldLabel required>Tax Class</FieldLabel>
                    <TextField
                      select
                      fullWidth
                      value={taxClass}
                      onChange={(e) => setTaxClass(e.target.value)}
                    >
                      {TAX_OPTIONS.map((t) => (
                        <MenuItem key={t} value={t}>
                          {t}
                        </MenuItem>
                      ))}
                    </TextField>
                    <HelperText>Set the product tax class.</HelperText>
                  </Grid>
                  <Grid size={{ xs: 12, lg: 6 }}>
                    <FieldLabel required>VAT Amount (%)</FieldLabel>
                    <TextField
                      fullWidth
                      value={vat}
                      onChange={(e) => setVat(e.target.value)}
                      slotProps={{
                        htmlInput: { "aria-label": "VAT Amount (%) *" },
                      }}
                    />
                    <HelperText>Set the product VAT about.</HelperText>
                  </Grid>
                </Grid>
              </CardSection>

              <CustomerReviewsCard />
            </Stack>
          </Grid>

          {/* Right column */}
          <Grid size={{ xs: 12, lg: 4 }}>
            <Stack spacing={3}>
              <CardSection title="Thumbnail">
                <Box
                  onClick={() => thumbnailInputRef.current?.click()}
                  sx={{
                    mt: 3,
                    mb: 2,
                    borderRadius: "18px",
                    overflow: "hidden",
                    cursor: "pointer",
                    bgcolor: "grey.900",
                    "&:hover": { opacity: 0.92 },
                  }}
                >
                  <Box
                    component="img"
                    src={thumbnailUrl}
                    alt="Product thumbnail"
                    sx={{
                      display: "block",
                      width: "100%",
                      height: 180,
                      objectFit: "cover",
                    }}
                  />
                </Box>
                <input
                  ref={thumbnailInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  hidden
                  onChange={(e) => {
                    handleThumbnailChange(e.target.files);
                    e.target.value = "";
                  }}
                />
                <Typography
                  variant="caption"
                  color="textSecondary"
                  sx={{
                    display: "block",
                    textAlign: "center",
                    fontSize: "0.75rem",
                    lineHeight: "1rem",
                  }}
                >
                  Click on image to change
                </Typography>
              </CardSection>

              <CardSection
                title="Status"
                titleAdornment={
                  <Avatar
                    sx={{
                      width: 15,
                      height: 15,
                      bgcolor: statusDotColor,
                      svg: { display: "none" },
                    }}
                  />
                }
              >
                <TextField
                  select
                  fullWidth
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  sx={{ mt: 2 }}
                  slotProps={{ htmlInput: { "aria-label": "Scheduled" } }}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <MenuItem key={s} value={s}>
                      {s}
                    </MenuItem>
                  ))}
                </TextField>
                <HelperText>Set the product status.</HelperText>
              </CardSection>

              <CardSection title="Product Details">
                <FieldLabel sx={{ mt: 0 }}>Categories</FieldLabel>
                <Autocomplete
                  multiple
                  options={CATEGORY_OPTIONS}
                  value={categories}
                  onChange={(_, v) => setCategories(v)}
                  renderInput={(params) => (
                    <TextField {...params} placeholder="Categories" />
                  )}
                />
                <HelperText>Add product to a category.</HelperText>

                <Button
                  fullWidth
                  color="primary"
                  startIcon={<IconPlus size={18} />}
                  sx={{
                    mt: 2,
                    bgcolor: "primary.light",
                    color: "primary.main",
                    "&:hover": {
                      bgcolor: "primary.main",
                      color: "#fff",
                    },
                  }}
                >
                  Create New Category
                </Button>

                <FieldLabel>Tags</FieldLabel>
                <Autocomplete
                  multiple
                  options={TAG_OPTIONS}
                  value={tags}
                  onChange={(_, v) => setTags(v)}
                  renderInput={(params) => (
                    <TextField {...params} placeholder="Tags" />
                  )}
                />
                <HelperText>Add product to a category.</HelperText>
              </CardSection>

              <SalesStatsCard />

              <CardSection title="Product Template">
                <FieldLabel sx={{ mt: 0 }}>Select a product template</FieldLabel>
                <TextField
                  select
                  fullWidth
                  value={template}
                  onChange={(e) => setTemplate(e.target.value)}
                  slotProps={{ htmlInput: { "aria-label": "Select a product template" } }}
                >
                  {TEMPLATE_OPTIONS.map((t) => (
                    <MenuItem key={t} value={t}>
                      {t}
                    </MenuItem>
                  ))}
                </TextField>
                <HelperText>
                  Assign a template from your current theme to define how a
                  single product is displayed.
                </HelperText>
              </CardSection>
            </Stack>
          </Grid>
        </Grid>

        <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
          <Button type="submit" variant="contained" color="primary">
            Save Changes
          </Button>
          <Button
            component={Link}
            href="/apps/ecommerce/list"
            variant="outlined"
            color="error"
            sx={{
              "&:hover": {
                bgcolor: "error.main",
                color: "#fff",
                borderColor: "error.main",
              },
            }}
          >
            Cancel
          </Button>
        </Stack>
      </form>
    </Box>
  );
}
