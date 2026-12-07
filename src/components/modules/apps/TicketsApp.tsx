"use client";

import { useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Chip,
  Grid,
  IconButton,
  InputAdornment,
  Pagination,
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
import { IconSearch, IconTrash } from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

type TicketStatus = "Open" | "Pending" | "Closed";
type FilterKey = "Total" | TicketStatus;

type Ticket = {
  id: number;
  title: string;
  subtitle: string;
  assignee: string;
  avatar: string;
  status: TicketStatus;
  date: string;
};

const DESC =
  "ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos";

const SEED: Ticket[] = [
  {
    id: 1,
    title: "Sed ut perspiciatis unde omnis iste",
    subtitle: DESC,
    assignee: "Liam",
    avatar: "/images/profile/user-10.jpg",
    status: "Closed",
    date: "Tue, Mar 16",
  },
  {
    id: 2,
    title: "Consequuntur magni dolores eos qui ratione",
    subtitle: DESC,
    assignee: "Steve",
    avatar: "/images/profile/user-2.png",
    status: "Pending",
    date: "Thu, Apr 5",
  },
  {
    id: 3,
    title: "Exercitationem ullam corporis",
    subtitle: DESC,
    assignee: "Jack",
    avatar: "/images/profile/user-3.png",
    status: "Open",
    date: "Fri, Jan 4",
  },
  {
    id: 4,
    title: "Sed ut perspiciatis unde omnis iste",
    subtitle: DESC,
    assignee: "Steve",
    avatar: "/images/profile/user-4.png",
    status: "Closed",
    date: "Sat, Jun 4",
  },
  {
    id: 5,
    title: "Exercitationem ullam corporis",
    subtitle: DESC,
    assignee: "Liam",
    avatar: "/images/profile/user-5.png",
    status: "Closed",
    date: "Thu, Sep 19",
  },
  {
    id: 6,
    title: "Consequuntur magni dolores eos qui ratione",
    subtitle: DESC,
    assignee: "Jack",
    avatar: "/images/profile/user-6.jpg",
    status: "Pending",
    date: "Fri, Dec 11",
  },
  {
    id: 7,
    title: "Sed ut perspiciatis unde omnis iste",
    subtitle: DESC,
    assignee: "Steve",
    avatar: "/images/profile/user-7.jpg",
    status: "Open",
    date: "Tue, Apr 7",
  },
  {
    id: 8,
    title: "Consequuntur magni dolores eos qui ratione",
    subtitle: DESC,
    assignee: "John",
    avatar: "/images/profile/user-8.jpg",
    status: "Closed",
    date: "Sun, Jul 6",
  },
];

const STATUS_STYLE: Record<
  TicketStatus,
  { bg: string; color: string; chipBg: string }
> = {
  Pending: { bg: "#fff6ea", color: "#f8c076", chipBg: "#fff6ea" },
  Open: { bg: "#dffff3", color: "#4bd08b", chipBg: "#dffff3" },
  Closed: { bg: "#ffede9", color: "#fb977d", chipBg: "#ffede9" },
};

const SUMMARY: {
  key: FilterKey;
  label: string;
  bg: string;
  color: string;
}[] = [
  { key: "Total", label: "Total Tickets", bg: "primary.light", color: "primary.main" },
  {
    key: "Pending",
    label: "Pending Tickets",
    bg: "#fff6ea",
    color: "#f8c076",
  },
  { key: "Open", label: "Open Tickets", bg: "#dffff3", color: "#4bd08b" },
  {
    key: "Closed",
    label: "Closed Tickets",
    bg: "#ffede9",
    color: "#fb977d",
  },
];

const ROWS_PER_PAGE = 8;

export default function TicketsApp() {
  const [tickets, setTickets] = useState(SEED);
  const [filter, setFilter] = useState<FilterKey>("Total");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const counts = useMemo(() => {
    return {
      Total: tickets.length,
      Pending: tickets.filter((t) => t.status === "Pending").length,
      Open: tickets.filter((t) => t.status === "Open").length,
      Closed: tickets.filter((t) => t.status === "Closed").length,
    };
  }, [tickets]);

  const filtered = useMemo(() => {
    let list =
      filter === "Total"
        ? tickets
        : tickets.filter((t) => t.status === filter);
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.assignee.toLowerCase().includes(q) ||
        t.status.toLowerCase().includes(q) ||
        String(t.id).includes(q)
    );
  }, [tickets, filter, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / ROWS_PER_PAGE));
  const paged = filtered.slice(
    (page - 1) * ROWS_PER_PAGE,
    page * ROWS_PER_PAGE
  );

  const selectFilter = (key: FilterKey) => {
    setFilter(key);
    setPage(1);
  };

  const removeTicket = (id: number) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <BlankCard>
      <Box sx={{ p: { xs: 2.5, md: 3.75 } }}>
        <Grid container spacing={3} sx={{ textAlign: "center" }}>
          {SUMMARY.map((item) => (
              <Grid key={item.key} size={{ xs: 12, md: 6, lg: 3 }}>
                <Box
                  onClick={() => selectFilter(item.key)}
                  sx={{
                    p: 3.75,
                    borderRadius: "18px",
                    bgcolor: item.bg,
                    color: item.color,
                    cursor: "pointer",
                    transition: "0.1s ease-in",
                    "&:hover": { transform: "scale(1.03)" },
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{ fontWeight: 600, fontSize: "1.5rem", lineHeight: "1.75rem" }}
                  >
                    {counts[item.key]}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, fontSize: "1rem", lineHeight: "1.2rem", mt: 0.5 }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 4, mb: 3, maxWidth: 260, ml: "auto" }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IconSearch size={18} stroke={1.5} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "25px",
              },
            }}
          />
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 720 }}>
            <TableHead>
              <TableRow>
                {["Id", "Ticket", "Assigned To", "Status", "Date", "Action"].map(
                  (h) => (
                    <TableCell
                      key={h}
                      align={h === "Action" ? "right" : "left"}
                      sx={{
                        borderBottom: "1px solid #e5eaef",
                        py: 2,
                        px: 2,
                      }}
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
              </TableRow>
            </TableHead>
            <TableBody>
              {paged.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                    <Typography color="text.secondary">
                      No tickets found
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                paged.map((ticket) => {
                  const st = STATUS_STYLE[ticket.status];
                  return (
                    <TableRow key={ticket.id} hover>
                      <TableCell
                        sx={{ borderBottom: "1px solid #e5eaef", py: 2.5, px: 2 }}
                      >
                        <Typography sx={{ fontSize: 14 }}>{ticket.id}</Typography>
                      </TableCell>
                      <TableCell
                        sx={{
                          borderBottom: "1px solid #e5eaef",
                          py: 2.5,
                          px: 2,
                          maxWidth: 360,
                        }}
                      >
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 600,
                            fontSize: "0.875rem",
                            mb: 0.5,
                          }}
                        >
                          {ticket.title}
                        </Typography>
                        <Typography
                          color="text.secondary"
                          sx={{
                            fontSize: 13,
                            lineHeight: 1.45,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {ticket.subtitle}
                        </Typography>
                      </TableCell>
                      <TableCell
                        sx={{ borderBottom: "1px solid #e5eaef", py: 2.5, px: 2 }}
                      >
                        <Stack
                          direction="row"
                          spacing={1.5}
                          sx={{ alignItems: "center" }}
                        >
                          <Avatar
                            src={ticket.avatar}
                            alt={ticket.assignee}
                            sx={{ width: 40, height: 40 }}
                          />
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 600, fontSize: "0.875rem" }}
                          >
                            {ticket.assignee}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell
                        sx={{ borderBottom: "1px solid #e5eaef", py: 2.5, px: 2 }}
                      >
                        <Chip
                          label={ticket.status}
                          size="small"
                          sx={{
                            height: 24,
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            bgcolor: st.chipBg,
                            color: st.color,
                            borderRadius: "16px",
                            "& .MuiChip-label": { px: 1.25 },
                          }}
                        />
                      </TableCell>
                      <TableCell
                        sx={{ borderBottom: "1px solid #e5eaef", py: 2.5, px: 2 }}
                      >
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 400, fontSize: "0.875rem" }}
                        >
                          {ticket.date}
                        </Typography>
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{ borderBottom: "1px solid #e5eaef", py: 2.5, px: 2 }}
                      >
                        <IconButton
                          size="small"
                          aria-label="Delete Ticket"
                          onClick={() => removeTicket(ticket.id)}
                          sx={{ color: "error.main" }}
                        >
                          <IconTrash size={18} stroke={1.5} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Box
          sx={{
            mt: 3,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Pagination
            count={pageCount}
            page={Math.min(page, pageCount)}
            onChange={(_, value) => setPage(value)}
            color="primary"
            shape="rounded"
          />
        </Box>
      </Box>
    </BlankCard>
  );
}
