"use client";

import { useMemo, useState } from "react";
import {
  Avatar,
  AvatarGroup,
  Box,
  Checkbox,
  FormControlLabel,
  IconButton,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Toolbar,
  Typography,
} from "@mui/material";
import { IconFilter } from "@tabler/icons-react";
import { KcsiChildCard, KcsiPageHeader } from "./KcsiChrome";

type StatusKey = "Active" | "Pending" | "Completed" | "Cancel";
type Order = "asc" | "desc";
type OrderBy = "name" | "project" | "status" | "weeks" | "budget";

type Row = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  project: string;
  team: string[];
  status: StatusKey;
  weeks: number;
  budget: string;
  budgetValue: number;
};

const letterColors = ["#768B9E", "#FB977D", "primary.main", "#49BEFF", "#FA896B", "#13DEB9"];

const statusDot: Record<StatusKey, string> = {
  Active: "success.main",
  Pending: "warning.main",
  Completed: "primary.main",
  Cancel: "error.main",
};

const rows: Row[] = [
  {
    id: 1,
    name: "Sunil Joshi",
    email: "sunil@gmail.com",
    avatar: "/images/profile/user-1.jpg",
    project: "KCSI Portal",
    team: ["S", "D"],
    status: "Active",
    weeks: 11,
    budget: "$3.9k",
    budgetValue: 3.9,
  },
  {
    id: 2,
    name: "Andrew McDownland",
    email: "andrew@gmail.com",
    avatar: "/images/profile/user-2.png",
    project: "Ops Console",
    team: ["A", "X", "N"],
    status: "Pending",
    weeks: 19,
    budget: "$24.5k",
    budgetValue: 24.5,
  },
  {
    id: 3,
    name: "Christopher Jamil",
    email: "jamil@gmail.com",
    avatar: "/images/profile/user-3.png",
    project: "Member Hub",
    team: ["X"],
    status: "Completed",
    weeks: 30,
    budget: "$12.8k",
    budgetValue: 12.8,
  },
  {
    id: 4,
    name: "Nirav Joshi",
    email: "nirav@gmail.com",
    avatar: "/images/profile/user-4.png",
    project: "Landing Toolkit",
    team: ["Y", "X"],
    status: "Active",
    weeks: 40,
    budget: "$2.4k",
    budgetValue: 2.4,
  },
  {
    id: 5,
    name: "Micheal Doe",
    email: "micheal@gmail.com",
    avatar: "/images/profile/user-5.png",
    project: "Campaign Studio",
    team: ["S"],
    status: "Cancel",
    weeks: 1,
    budget: "$9.3k",
    budgetValue: 9.3,
  },
  {
    id: 6,
    name: "John Deo",
    email: "john@gmail.com",
    avatar: "/images/profile/user-6.jpg",
    project: "Analytics Suite",
    team: ["J", "D"],
    status: "Active",
    weeks: 12,
    budget: "$5.1k",
    budgetValue: 5.1,
  },
  {
    id: 7,
    name: "Yuvraj Sheth",
    email: "yuvraj@gmail.com",
    avatar: "/images/profile/user-7.jpg",
    project: "Support Board",
    team: ["Y", "A", "X"],
    status: "Pending",
    weeks: 8,
    budget: "$7.2k",
    budgetValue: 7.2,
  },
  {
    id: 8,
    name: "Olivia Rhye",
    email: "olivia@gmail.com",
    avatar: "/images/profile/user-8.jpg",
    project: "Finance Desk",
    team: ["O", "R"],
    status: "Completed",
    weeks: 22,
    budget: "$15.0k",
    budgetValue: 15,
  },
  {
    id: 9,
    name: "Barbara Steele",
    email: "barbara@gmail.com",
    avatar: "/images/profile/user-9.jpg",
    project: "KCSI Template",
    team: ["B"],
    status: "Active",
    weeks: 6,
    budget: "$4.6k",
    budgetValue: 4.6,
  },
  {
    id: 10,
    name: "Leonard Gordon",
    email: "leonard@gmail.com",
    avatar: "/images/profile/user-10.jpg",
    project: "HR Workspace",
    team: ["L", "G", "X"],
    status: "Cancel",
    weeks: 3,
    budget: "$1.8k",
    budgetValue: 1.8,
  },
];

function getComparator(order: Order, orderBy: OrderBy) {
  return (a: Row, b: Row) => {
    let left: string | number = a[orderBy === "budget" ? "budgetValue" : orderBy];
    let right: string | number = b[orderBy === "budget" ? "budgetValue" : orderBy];
    if (orderBy === "name") {
      left = a.name;
      right = b.name;
    }
    if (orderBy === "project") {
      left = a.project;
      right = b.project;
    }
    if (right < left) return order === "desc" ? -1 : 1;
    if (right > left) return order === "desc" ? 1 : -1;
    return 0;
  };
}

export default function TablesEnhancedApp() {
  const [order, setOrder] = useState<Order>("asc");
  const [orderBy, setOrderBy] = useState<OrderBy>("name");
  const [selected, setSelected] = useState<number[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [dense, setDense] = useState(false);

  const sorted = useMemo(
    () => [...rows].sort(getComparator(order, orderBy)),
    [order, orderBy],
  );
  const visible = sorted.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleSelectAll = (checked: boolean) => {
    setSelected(checked ? rows.map((r) => r.id) : []);
  };

  const handleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleSort = (property: OrderBy) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  return (
    <Box>
      <KcsiPageHeader title="Enhanced Table" />
      <KcsiChildCard title="Enhanced Table">
        <Toolbar
          sx={{
            pl: { sm: 0 },
            pr: { xs: 0, sm: 0 },
            minHeight: "48px !important",
            mb: 1,
          }}
        >
          <Typography variant="h6" sx={{ flex: 1, fontWeight: 600 }}>
            Filter
          </Typography>
          <IconButton aria-label="filter list">
            <IconFilter size={20} />
          </IconButton>
        </Toolbar>

        <TableContainer>
          <Table size={dense ? "small" : "medium"}>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox
                    color="primary"
                    indeterminate={selected.length > 0 && selected.length < rows.length}
                    checked={rows.length > 0 && selected.length === rows.length}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                </TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  <TableSortLabel
                    active={orderBy === "name"}
                    direction={orderBy === "name" ? order : "asc"}
                    onClick={() => handleSort("name")}
                  >
                    Team Lead
                  </TableSortLabel>
                </TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  <TableSortLabel
                    active={orderBy === "project"}
                    direction={orderBy === "project" ? order : "asc"}
                    onClick={() => handleSort("project")}
                  >
                    Project Name
                  </TableSortLabel>
                </TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Team</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  <TableSortLabel
                    active={orderBy === "status"}
                    direction={orderBy === "status" ? order : "asc"}
                    onClick={() => handleSort("status")}
                  >
                    Status
                  </TableSortLabel>
                </TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  <TableSortLabel
                    active={orderBy === "weeks"}
                    direction={orderBy === "weeks" ? order : "asc"}
                    onClick={() => handleSort("weeks")}
                  >
                    Weeks
                  </TableSortLabel>
                </TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  <TableSortLabel
                    active={orderBy === "budget"}
                    direction={orderBy === "budget" ? order : "asc"}
                    onClick={() => handleSort("budget")}
                  >
                    Budget
                  </TableSortLabel>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {visible.map((row) => {
                const isSelected = selected.includes(row.id);
                return (
                  <TableRow
                    key={row.id}
                    hover
                    selected={isSelected}
                    onClick={() => handleSelect(row.id)}
                    sx={{ cursor: "pointer" }}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox
                        color="primary"
                        checked={isSelected}
                        onClick={(e) => e.stopPropagation()}
                        onChange={() => handleSelect(row.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <Avatar src={row.avatar} alt={row.name} sx={{ width: 40, height: 40 }} />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {row.name}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {row.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2">{row.project}</Typography>
                    </TableCell>
                    <TableCell>
                      <AvatarGroup
                        max={4}
                        sx={{
                          justifyContent: "flex-start",
                          "& .MuiAvatar-root": {
                            width: 32,
                            height: 32,
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            border: "2px solid #fff",
                          },
                        }}
                      >
                        {row.team.map((letter, i) => (
                          <Avatar
                            key={`${row.id}-${letter}`}
                            sx={{
                              bgcolor: letterColors[i % letterColors.length],
                              color: "#fff",
                            }}
                          >
                            {letter}
                          </Avatar>
                        ))}
                      </AvatarGroup>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: statusDot[row.status],
                          }}
                        />
                        <Typography variant="subtitle2">{row.status}</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2">{row.weeks}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {row.budget}
                      </Typography>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            mt: 1,
            pt: 1,
          }}
        >
          <FormControlLabel
            control={
              <Switch
                checked={dense}
                onChange={(e) => setDense(e.target.checked)}
                color="primary"
              />
            }
            label="Dense padding"
          />
          <TablePagination
            component="div"
            count={rows.length}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10]}
          />
        </Stack>
      </KcsiChildCard>
    </Box>
  );
}
