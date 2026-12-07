"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Drawer,
  Grid,
  IconButton,
  InputAdornment,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  IconArchive,
  IconArrowLeft,
  IconEdit,
  IconFolder,
  IconMail,
  IconMenu2,
  IconSearch,
  IconSend,
  IconStar,
  IconStarFilled,
  IconTrash,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

type Contact = {
  id: number;
  name: string;
  department: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
  starred: boolean;
  frequent: boolean;
  avatar: string;
};

const AVATARS = [
  "/images/profile/user-1.png",
  "/images/profile/user-2.png",
  "/images/profile/user-3.png",
  "/images/profile/user-4.png",
  "/images/profile/user-5.png",
];

const SEED: Contact[] = [
  {
    id: 1,
    name: "Georgeanna Ramero",
    department: "Sales",
    company: "Muller Inc",
    email: "qq739v47ggn@claimab.com",
    phone: "456-485-5623",
    address: "19214 110th Rd, Saint Albans, NY, 1141",
    notes:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque bibendum dignissim purus.",
    starred: true,
    frequent: true,
    avatar: AVATARS[0],
  },
  {
    id: 2,
    name: "Cami Macha",
    department: "Support",
    company: "Apple Inc",
    email: "camimacha@claimab.com",
    phone: "428-326-5353",
    address: "25 Blue Lagoon Drive, Miami, FL",
    notes: "Prefers email follow-ups for ticket escalations.",
    starred: false,
    frequent: true,
    avatar: AVATARS[1],
  },
  {
    id: 3,
    name: "Alda Ziemer",
    department: "Engineering",
    company: "Tech Soft",
    email: "aldaziemer@claimab.com",
    phone: "341-235-1234",
    address: "12 Market Street, San Francisco, CA",
    notes: "Lead backend engineer for API integrations.",
    starred: false,
    frequent: false,
    avatar: AVATARS[2],
  },
  {
    id: 4,
    name: "Luciano Macpherson",
    department: "Support",
    company: "Vercel LLC",
    email: "luciano@claimab.com",
    phone: "512-998-2211",
    address: "88 Harbor Blvd, Seattle, WA",
    notes: "Handles VIP customer success accounts.",
    starred: true,
    frequent: true,
    avatar: AVATARS[3],
  },
  {
    id: 5,
    name: "Dalton Paden",
    department: "Engineering",
    company: "Cloud Nine",
    email: "daltonpaden@claimab.com",
    phone: "213-444-8890",
    address: "400 Sunset Ave, Los Angeles, CA",
    notes: "Frontend specialist focusing on dashboards.",
    starred: false,
    frequent: false,
    avatar: AVATARS[4],
  },
  {
    id: 6,
    name: "Juan Granado",
    department: "Support",
    company: "Muller Inc",
    email: "juangranado@claimab.com",
    phone: "305-776-4420",
    address: "9 Ocean Drive, Miami, FL",
    notes: "Available for weekend on-call rotations.",
    starred: false,
    frequent: true,
    avatar: AVATARS[1],
  },
  {
    id: 7,
    name: "Revan Allen",
    department: "Support",
    company: "KCSI Soft",
    email: "revanallen@claimab.com",
    phone: "617-220-3344",
    address: "77 Beacon Street, Boston, MA",
    notes: "Strong knowledge of billing workflows.",
    starred: false,
    frequent: false,
    avatar: AVATARS[2],
  },
  {
    id: 8,
    name: "Juley Huseman",
    department: "Sales",
    company: "Northwind",
    email: "juleyhuseman@claimab.com",
    phone: "718-555-0199",
    address: "150 Broadway, New York, NY",
    notes: "Key account manager for enterprise deals.",
    starred: true,
    frequent: true,
    avatar: AVATARS[3],
  },
  {
    id: 9,
    name: "Bridgette Phung",
    department: "Engineering",
    company: "DevWorks",
    email: "bridgette@claimab.com",
    phone: "415-900-1122",
    address: "220 Mission St, San Francisco, CA",
    notes: "Owns mobile release pipeline.",
    starred: false,
    frequent: false,
    avatar: AVATARS[4],
  },
  {
    id: 10,
    name: "Ernest Cousins",
    department: "Support",
    company: "Muller Inc",
    email: "ernestcousins@claimab.com",
    phone: "404-321-7788",
    address: "33 Peachtree Rd, Atlanta, GA",
    notes: "Escalation contact for regional partners.",
    starred: false,
    frequent: true,
    avatar: AVATARS[0],
  },
  {
    id: 11,
    name: "Nicolette Trapani",
    department: "Engineering",
    company: "ByteForge",
    email: "nicolette@claimab.com",
    phone: "646-888-3300",
    address: "1 World Trade Center, New York, NY",
    notes: "Platform reliability engineer.",
    starred: false,
    frequent: false,
    avatar: AVATARS[1],
  },
  {
    id: 12,
    name: "Virginia Bourdeau",
    department: "Support",
    company: "Apple Inc",
    email: "virginia@claimab.com",
    phone: "212-700-4455",
    address: "500 5th Avenue, New York, NY",
    notes: "Coordinates customer onboarding sessions.",
    starred: false,
    frequent: true,
    avatar: AVATARS[2],
  },
];

type FilterKey = "all" | "frequent" | "starred" | "Engineering" | "Support" | "Sales";

const FILTERS: { key: FilterKey; label: string; icon: ReactNode }[] = [
  { key: "all", label: "All", icon: <IconMail size={20} /> },
  { key: "frequent", label: "Frequent", icon: <IconSend size={20} /> },
  { key: "starred", label: "Starred", icon: <IconArchive size={20} /> },
];

const CATEGORIES: { key: FilterKey; label: string; color: string }[] = [
  { key: "Engineering", label: "Engineering", color: "primary.main" },
  { key: "Support", label: "Support", color: "#fb977d" },
  { key: "Sales", label: "Sales", color: "#4bd08b" },
];

const emptyForm = {
  name: "",
  department: "Sales",
  company: "",
  email: "",
  phone: "",
  address: "",
  notes: "",
};

export default function ContactsApp() {
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up("md"));
  const showFilters = useMediaQuery(theme.breakpoints.up("lg"));

  const [items, setItems] = useState(SEED);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("Support");
  const [selectedId, setSelectedId] = useState(SEED[0].id);
  const [leftOpen, setLeftOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    let list = items;
    if (filter === "frequent") list = list.filter((c) => c.frequent);
    else if (filter === "starred") list = list.filter((c) => c.starred);
    else if (filter === "Engineering" || filter === "Support" || filter === "Sales") {
      list = list.filter((c) => c.department === filter);
    }

    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
    );
  }, [items, filter, query]);

  const selected = items.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  const toggleStar = (id: number) => {
    setItems((prev) => prev.map((c) => (c.id === id ? { ...c, starred: !c.starred } : c)));
  };

  const remove = (id: number) => {
    setItems((prev) => {
      const next = prev.filter((c) => c.id !== id);
      if (selectedId === id) setSelectedId(next[0]?.id ?? 0);
      return next;
    });
  };

  const openAdd = () => {
    setForm(emptyForm);
    setAddOpen(true);
  };

  const openEdit = () => {
    if (!selected) return;
    setForm({
      name: selected.name,
      department: selected.department,
      company: selected.company,
      email: selected.email,
      phone: selected.phone,
      address: selected.address,
      notes: selected.notes,
    });
    setEditOpen(true);
  };

  const saveAdd = () => {
    if (!form.name.trim()) return;
    const id = Math.max(0, ...items.map((c) => c.id)) + 1;
    const contact: Contact = {
      id,
      name: form.name,
      department: form.department,
      company: form.company || "—",
      email: form.email || `${form.name.split(" ")[0].toLowerCase()}@claimab.com`,
      phone: form.phone || "000-000-0000",
      address: form.address || "—",
      notes: form.notes || "",
      starred: false,
      frequent: false,
      avatar: AVATARS[id % AVATARS.length],
    };
    setItems((prev) => [contact, ...prev]);
    setSelectedId(id);
    setAddOpen(false);
  };

  const saveEdit = () => {
    if (!selected) return;
    setItems((prev) =>
      prev.map((c) =>
        c.id === selected.id
          ? {
              ...c,
              name: form.name || c.name,
              department: form.department || c.department,
              company: form.company || c.company,
              email: form.email || c.email,
              phone: form.phone || c.phone,
              address: form.address || c.address,
              notes: form.notes,
            }
          : c
      )
    );
    setEditOpen(false);
  };

  const filterList = (
    <Box sx={{ p: 2, height: "100%", display: "flex", flexDirection: "column" }}>
      <Button
        variant="contained"
        fullWidth
        onClick={openAdd}
        sx={{
          mb: 2,
          boxShadow: "none",
          borderRadius: "25px",
          bgcolor: "primary.main",
          "&:hover": { bgcolor: "primary.main", boxShadow: "none" },
        }}
      >
        Add New Contact
      </Button>

      <List disablePadding sx={{ mb: 1 }}>
        {FILTERS.map((item) => (
          <ListItemButton
            key={item.key}
            selected={filter === item.key}
            onClick={() => {
              setFilter(item.key);
              setLeftOpen(false);
            }}
            sx={{
              mb: 0.5,
              borderRadius: "18px",
              color: filter === item.key ? "primary.main" : "text.primary",
              "&.Mui-selected": { bgcolor: "primary.light" },
              "&.Mui-selected:hover": { bgcolor: "primary.light" },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>{item.icon}</ListItemIcon>
            <ListItemText
              primary={item.label}
              slotProps={{
                primary: {
                  sx: { fontSize: 14, fontWeight: filter === item.key ? 600 : 400 },
                },
              }}
            />
          </ListItemButton>
        ))}
      </List>

      <Typography
        variant="subtitle2"
        sx={{ px: 2, py: 1, fontWeight: 600, color: "text.secondary", opacity: 0.7 }}
      >
        Categories
      </Typography>
      <List disablePadding>
        {CATEGORIES.map((item) => (
          <ListItemButton
            key={item.key}
            selected={filter === item.key}
            onClick={() => {
              setFilter(item.key);
              setLeftOpen(false);
            }}
            sx={{
              mb: 0.5,
              borderRadius: "18px",
              "&.Mui-selected": { bgcolor: "primary.light" },
              "&.Mui-selected:hover": { bgcolor: "primary.light" },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: item.color }}>
              <IconFolder size={20} />
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              slotProps={{
                primary: {
                  sx: {
                    fontSize: 14,
                    fontWeight: filter === item.key ? 600 : 400,
                    color: filter === item.key ? "primary.main" : "text.primary",
                  },
                },
              }}
            />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  const contactFormFields = (
    <Stack spacing={2} sx={{ pt: 1 }}>
      {(
        [
          ["name", "Name"],
          ["company", "Company"],
          ["phone", "Phone"],
          ["email", "Email"],
          ["address", "Address"],
          ["department", "Department"],
          ["notes", "Notes"],
        ] as const
      ).map(([key, label]) => (
        <TextField
          key={key}
          label={label}
          fullWidth
          size="small"
          multiline={key === "notes"}
          minRows={key === "notes" ? 3 : undefined}
          value={form[key]}
          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        />
      ))}
    </Stack>
  );

  return (
    <BlankCard>
      <Box sx={{ display: "flex", minHeight: { xs: 560, md: "calc(100vh - 200px)" } }}>
        {/* Left filters */}
        {showFilters ? (
          <Box
            sx={{
              width: 240,
              flexShrink: 0,
              borderRight: "1px solid",
              borderColor: "divider",
            }}
          >
            {filterList}
          </Box>
        ) : (
          <Drawer
            open={leftOpen}
            onClose={() => setLeftOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{
              "& .MuiDrawer-paper": {
                width: 260,
                borderRadius: 0,
                boxShadow: "0 2px 6px rgba(37,83,185,.1)",
              },
            }}
          >
            {filterList}
          </Drawer>
        )}

        {/* Middle list */}
        <Box
          sx={{
            width: { xs: "100%", md: 320 },
            flexShrink: 0,
            borderRight: { md: "1px solid" },
            borderColor: { md: "divider" },
            display: {
              xs: !mdUp && mobileShowDetail ? "none" : "flex",
              md: "flex",
            },
            flexDirection: "column",
          }}
        >
          <Stack direction="row" spacing={1} sx={{ p: 2, alignItems: "center" }}>
            {!showFilters && (
              <IconButton
                onClick={() => setLeftOpen(true)}
                sx={{
                  bgcolor: "primary.main",
                  color: "#fff",
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  "&:hover": { bgcolor: "primary.main" },
                }}
              >
                <IconMenu2 size={16} />
              </IconButton>
            )}
            <TextField
              fullWidth
              size="small"
              placeholder="Search Contacts"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconSearch size={18} />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "18px",
                  bgcolor: "background.paper",
                },
              }}
            />
          </Stack>
          <Divider />
          <List
            disablePadding
            sx={{
              flex: 1,
              overflow: "auto",
              maxHeight: { xs: 420, md: "calc(100vh - 270px)" },
            }}
          >
            {filtered.map((c) => (
              <ListItemButton
                key={c.id}
                selected={selected?.id === c.id}
                onClick={() => {
                  setSelectedId(c.id);
                  setMobileShowDetail(true);
                }}
                sx={{
                  py: 1.5,
                  px: 2,
                  borderRadius: 0,
                  "&.Mui-selected": {
                    bgcolor: "primary.light",
                    "&:hover": { bgcolor: "primary.light" },
                  },
                }}
              >
                <Avatar src={c.avatar} alt={c.name} sx={{ width: 40, height: 40, mr: 1.5 }} />
                <ListItemText
                  primary={
                    <Typography variant="subtitle2" fontWeight={600} noWrap>
                      {c.name}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="body2" color="textSecondary" noWrap>
                      {c.department}
                    </Typography>
                  }
                />
                <Stack direction="row" spacing={0.25}>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleStar(c.id);
                    }}
                  >
                    {c.starred ? (
                      <IconStarFilled size={18} color="#f8c076" />
                    ) : (
                      <IconStar size={18} />
                    )}
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(c.id);
                    }}
                  >
                    <IconTrash size={18} />
                  </IconButton>
                </Stack>
              </ListItemButton>
            ))}
            {filtered.length === 0 && (
              <Box sx={{ p: 3 }}>
                <Typography color="textSecondary">No contacts found</Typography>
              </Box>
            )}
          </List>
        </Box>

        {/* Right details */}
        <Box
          sx={{
            flex: 1,
            display: {
              xs: !mdUp && mobileShowDetail && selected ? "block" : "none",
              md: "block",
            },
            p: { xs: 2.5, md: 3 },
            minWidth: 0,
          }}
        >
          {selected ? (
            <Box>
              <Stack
                direction="row"
                sx={{ justifyContent: "space-between", alignItems: "center", mb: 3 }}
              >
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  {!mdUp && (
                    <IconButton onClick={() => setMobileShowDetail(false)} size="small">
                      <IconArrowLeft size={18} />
                    </IconButton>
                  )}
                  <Typography variant="h5" fontWeight={600}>
                    Contact Details
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={0.5}>
                  <IconButton onClick={() => toggleStar(selected.id)}>
                    {selected.starred ? (
                      <IconStarFilled size={20} color="#f8c076" />
                    ) : (
                      <IconStar size={20} />
                    )}
                  </IconButton>
                  <IconButton onClick={openEdit}>
                    <IconEdit size={20} />
                  </IconButton>
                  <IconButton onClick={() => remove(selected.id)}>
                    <IconTrash size={20} />
                  </IconButton>
                </Stack>
              </Stack>

              <Stack spacing={1} sx={{ alignItems: "center", textAlign: "center", mb: 4 }}>
                <Avatar src={selected.avatar} sx={{ width: 110, height: 110, mb: 1 }} />
                <Typography variant="h5" fontWeight={600}>
                  {selected.name}
                </Typography>
                <Typography color="textSecondary">{selected.department}</Typography>
                <Typography color="textSecondary">{selected.company}</Typography>
              </Stack>

              <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 0.5 }}>
                    Phone Number
                  </Typography>
                  <Typography fontWeight={500}>{selected.phone}</Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 0.5 }}>
                    Email address
                  </Typography>
                  <Typography fontWeight={500}>{selected.email}</Typography>
                </Grid>
                <Grid size={12}>
                  <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 0.5 }}>
                    Address
                  </Typography>
                  <Typography fontWeight={500}>{selected.address}</Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 0.5 }}>
                    Department
                  </Typography>
                  <Typography fontWeight={500}>{selected.department}</Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 0.5 }}>
                    Company
                  </Typography>
                  <Typography fontWeight={500}>{selected.company}</Typography>
                </Grid>
                <Grid size={12}>
                  <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 0.5 }}>
                    Notes
                  </Typography>
                  <Typography color="textSecondary">{selected.notes}</Typography>
                </Grid>
              </Grid>

              <Stack direction="row" spacing={1.5}>
                <Button
                  variant="contained"
                  onClick={openEdit}
                  sx={{
                    boxShadow: "none",
                    borderRadius: "25px",
                    bgcolor: "primary.main",
                    "&:hover": { bgcolor: "primary.main", boxShadow: "none" },
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="contained"
                  onClick={() => remove(selected.id)}
                  sx={{
                    boxShadow: "none",
                    borderRadius: "25px",
                    bgcolor: "#fb977d",
                    "&:hover": { bgcolor: "#fb977d", boxShadow: "none" },
                  }}
                >
                  Delete
                </Button>
              </Stack>
            </Box>
          ) : (
            <Typography color="textSecondary">Select a contact</Typography>
          )}
        </Box>
      </Box>

      <Dialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        fullWidth
        maxWidth="sm"
        slotProps={{
          paper: {
            sx: { borderRadius: "18px", overflow: "hidden" },
          },
        }}
      >
        <DialogTitle>Add New Contact</DialogTitle>
        <DialogContent>{contactFormFields}</DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setAddOpen(false)} sx={{ borderRadius: "25px" }}>
            Cancel
          </Button>
          <Button variant="contained" onClick={saveAdd} sx={{ boxShadow: "none", borderRadius: "25px" }}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        fullWidth
        maxWidth="sm"
        slotProps={{
          paper: {
            sx: { borderRadius: "18px", overflow: "hidden" },
          },
        }}
      >
        <DialogTitle>Edit Contact</DialogTitle>
        <DialogContent>{contactFormFields}</DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setEditOpen(false)} sx={{ borderRadius: "25px" }}>
            Cancel
          </Button>
          <Button variant="contained" onClick={saveEdit} sx={{ boxShadow: "none", borderRadius: "25px" }}>
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </BlankCard>
  );
}
