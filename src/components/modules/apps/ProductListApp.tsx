"use client";

import { useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  TextField,
  Toolbar,
  Typography,
  checkboxClasses,
} from "@mui/material";
import { IconDotsVertical, IconFilter, IconSearch } from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";
import { PRODUCTS, type Product, type StockStatus } from "./ecommerceData";

type Order = "asc" | "desc";
type OrderBy = "id" | "title" | "dateValue" | "stock" | "price";

function descendingComparator(a: Product, b: Product, orderBy: OrderBy) {
  const left = a[orderBy];
  const right = b[orderBy];
  if (right < left) return -1;
  if (right > left) return 1;
  return 0;
}

function getComparator(order: Order, orderBy: OrderBy) {
  return order === "desc"
    ? (a: Product, b: Product) => descendingComparator(a, b, orderBy)
    : (a: Product, b: Product) => -descendingComparator(a, b, orderBy);
}

const HEAD_CELLS: { id: OrderBy | "action"; label: string; sortable: boolean }[] = [
  { id: "title", label: "Products", sortable: true },
  { id: "dateValue", label: "Date", sortable: true },
  { id: "stock", label: "Status", sortable: true },
  { id: "price", label: "Price", sortable: true },
  { id: "action", label: "Action", sortable: true },
];

const ROW_LINE = "#e5eaef";

/** KCSI-style custom checkbox (rounded square + inset border) */
function KcsiCheckbox(props: React.ComponentProps<typeof Checkbox>) {
  return (
    <Checkbox
      disableRipple
      color="default"
      checkedIcon={
        <Box
          component="span"
          sx={{
            borderRadius: "3px",
            width: 19,
            height: 19,
            ml: "4px",
            bgcolor: "primary.main",
            boxShadow: "none",
            display: "block",
            backgroundImage:
              "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23fff'/%3E%3C/svg%3E\")",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        />
      }
      icon={
        <Box
          component="span"
          sx={{
            borderRadius: "3px",
            width: 19,
            height: 19,
            ml: "4px",
            boxShadow: "inset 0 0 0 1px #DFE5EF",
            bgcolor: "transparent",
            display: "block",
          }}
        />
      }
      sx={{
        p: "9px",
        [`&.${checkboxClasses.checked}`]: {
          color: "primary.main",
        },
      }}
      {...props}
    />
  );
}

function StatusDot({ stock }: { stock: StockStatus }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: "100%",
          bgcolor: stock === "InStock" ? "success.main" : "error.main",
          mr: 1,
          flexShrink: 0,
        }}
      />
      <Typography variant="subtitle2">{stock}</Typography>
    </Box>
  );
}

export default function ProductListApp() {
  const [order, setOrder] = useState<Order>("asc");
  const [orderBy, setOrderBy] = useState<OrderBy>("id");
  const [selected, setSelected] = useState<number[]>([]);
  const [page, setPage] = useState(0);
  const [dense, setDense] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? PRODUCTS.filter(
          (product) =>
            product.title.toLowerCase().includes(q) ||
            product.tags.toLowerCase().includes(q) ||
            product.category.toLowerCase().includes(q),
        )
      : PRODUCTS;
    return [...list].sort(getComparator(order, orderBy));
  }, [order, orderBy, query]);

  const visible = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - filtered.length) : 0;

  const handleRequestSort = (property: OrderBy | "action") => {
    if (property === "action") return;
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleSelectAll = (checked: boolean) => {
    setSelected(checked ? filtered.map((product) => product.id) : []);
  };

  const handleSelectOne = (id: number) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <BlankCard>
      <Toolbar
        sx={{
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
          minHeight: { xs: 64, sm: 64 },
        }}
      >
        <Box sx={{ flex: "1 1 100%" }}>
          <TextField
            size="small"
            placeholder="Search Product"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IconSearch size="1.1rem" />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "18px",
              },
            }}
          />
        </Box>
        <IconButton aria-label="Filter list">
          <IconFilter size="1.1rem" />
        </IconButton>
      </Toolbar>

      <TableContainer sx={{ borderTop: `1px solid ${ROW_LINE}` }}>
        <Table
          sx={{
            minWidth: 750,
            borderCollapse: "separate",
            borderSpacing: 0,
            "& .MuiTableCell-root": {
              borderBottom: "none",
            },
            "& .MuiTableRow-root": {
              boxShadow: `inset 0 -1px 0 ${ROW_LINE}`,
            },
          }}
          size={dense ? "small" : "medium"}
          aria-labelledby="product-list-table"
        >
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <KcsiCheckbox
                  indeterminate={selected.length > 0 && selected.length < filtered.length}
                  checked={filtered.length > 0 && selected.length === filtered.length}
                  onChange={(event) => handleSelectAll(event.target.checked)}
                  inputProps={{ "aria-label": "select all desserts" }}
                />
              </TableCell>
              {HEAD_CELLS.map((head) => (
                <TableCell
                  key={head.id}
                  align="left"
                  sortDirection={orderBy === head.id ? order : false}
                >
                  <TableSortLabel
                    active={orderBy === head.id}
                    direction={orderBy === head.id ? order : "asc"}
                    onClick={() => handleRequestSort(head.id)}
                    hideSortIcon={head.id === "action"}
                  >
                    {head.label}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((product, index) => {
              const isItemSelected = selected.includes(product.id);
              const labelId = `enhanced-table-checkbox-${index}`;

              return (
                <TableRow
                  hover
                  onClick={() => handleSelectOne(product.id)}
                  role="checkbox"
                  aria-checked={isItemSelected}
                  tabIndex={-1}
                  key={product.id}
                  selected={isItemSelected}
                  sx={{
                    "&.Mui-selected": {
                      bgcolor: "transparent",
                    },
                    "&.Mui-selected:hover": {
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  <TableCell padding="checkbox">
                    <KcsiCheckbox
                      checked={isItemSelected}
                      inputProps={{ "aria-labelledby": labelId }}
                    />
                  </TableCell>
                  <TableCell component="th" id={labelId} scope="row">
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Avatar src={product.image} alt="product" sx={{ width: 56, height: 56 }} />
                      <Box sx={{ ml: 2 }}>
                        <Typography variant="h6">{product.title}</Typography>
                        <Typography variant="subtitle2">{product.tags}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1">{product.date}</Typography>
                  </TableCell>
                  <TableCell>
                    <StatusDot stock={product.stock} />
                  </TableCell>
                  <TableCell align="left">
                    <Typography variant="h6">${product.price}</Typography>
                  </TableCell>
                  <TableCell>
                    <IconButton
                      size="small"
                      aria-label="Edit"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <IconDotsVertical size="1.1rem" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
            {emptyRows > 0 && (
              <TableRow style={{ height: (dense ? 33 : 53) * emptyRows }}>
                <TableCell colSpan={6} />
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filtered.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(_, newPage) => setPage(newPage)}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(parseInt(event.target.value, 10));
          setPage(0);
        }}
      />

      <Box sx={{ px: 2, pb: 1 }}>
        <FormControlLabel
          control={
            <KcsiCheckbox checked={dense} onChange={(event) => setDense(event.target.checked)} />
          }
          label="Dense padding"
        />
      </Box>
    </BlankCard>
  );
}
