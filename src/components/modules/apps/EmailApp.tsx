"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Checkbox,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Drawer,
  Fab,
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
  IconAlertCircle,
  IconArrowLeft,
  IconFileText,
  IconFolder,
  IconInbox,
  IconMenu2,
  IconPaperclip,
  IconPhoto,
  IconSearch,
  IconSend,
  IconStar,
  IconStarFilled,
  IconTrash,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

type FolderKey = "inbox" | "sent" | "draft" | "spam" | "trash";
type LabelKey = "Promotional" | "Social" | "Health";
type FilterKey = FolderKey | "starred" | "important" | LabelKey;

type Attachment = {
  name: string;
  size: string;
  icon: string;
};

type Email = {
  id: number;
  from: string;
  email: string;
  avatar: string;
  subject: string;
  preview: string;
  body: string[];
  regards?: string;
  time: string;
  label: LabelKey;
  folder: FolderKey;
  starred: boolean;
  important: boolean;
  unread: boolean;
  attachments?: Attachment[];
};

const FILTER_WIDTH = 240;
const LIST_WIDTH = 340;

const LABEL_STYLE_BASE: Record<LabelKey, { main: string; bg: string }> = {
  Promotional: { main: "#0085db", bg: "#e5f3fb" },
  Social: { main: "#fb977d", bg: "#ffede9" },
  Health: { main: "#4bd08b", bg: "#dffff3" },
};

const PARA =
  "Ut id ornare metus, sed auctor enim. Pellentesque nisi magna, laoreet a augue eget, tempor volutpat diam.";

const ATTACHMENTS: Attachment[] = [
  { name: "adobe.pdf", size: "2MB", icon: "/images/products/icon-adobe.svg" },
  { name: "abouts.html", size: "2MB", icon: "/images/products/icon-chrome.svg" },
  { name: "cheese.zip", size: "2MB", icon: "/images/products/icon-zip-folder.svg" },
];

const SEED: Email[] = [
  {
    id: 1,
    from: "James Smith",
    email: "abc@company.com",
    avatar: "/images/profile/user-1.jpg",
    subject: "Kindly check this latest updated",
    preview: "Kindly check this latest updated",
    body: [PARA, PARA],
    regards: "Regards, James Smith",
    time: "2 hours ago",
    label: "Promotional",
    folder: "inbox",
    starred: false,
    important: false,
    unread: true,
    attachments: ATTACHMENTS,
  },
  {
    id: 2,
    from: "David Smith",
    email: "david@company.com",
    avatar: "/images/profile/user-2.png",
    subject: "Literature from 45 BC, making",
    preview: "Literature from 45 BC, making",
    body: [PARA],
    regards: "Regards, David Smith",
    time: "1 day ago",
    label: "Social",
    folder: "inbox",
    starred: true,
    important: false,
    unread: true,
  },
  {
    id: 3,
    from: "Maria Rodriguez",
    email: "maria@company.com",
    avatar: "/images/profile/user-3.png",
    subject: "Latin professor at Hampden-Sydney College.",
    preview: "Latin professor at Hampden-Sydney College.",
    body: [PARA],
    regards: "Regards, Maria Rodriguez",
    time: "1 day ago",
    label: "Health",
    folder: "inbox",
    starred: false,
    important: false,
    unread: false,
  },
  {
    id: 4,
    from: "Mary Smith",
    email: "mary@company.com",
    avatar: "/images/profile/user-4.png",
    subject: "the cites of the word in classical.",
    preview: "the cites of the word in classical.",
    body: [PARA],
    regards: "Regards, Mary Smith",
    time: "1 day ago",
    label: "Promotional",
    folder: "inbox",
    starred: false,
    important: true,
    unread: false,
  },
  {
    id: 5,
    from: "James Smith",
    email: "abc@company.com",
    avatar: "/images/profile/user-1.jpg",
    subject: "All the Lorem Ipsum generators on the Internet.",
    preview: "All the Lorem Ipsum generators on the Internet.",
    body: [PARA],
    regards: "Regards, James Smith",
    time: "2 days ago",
    label: "Social",
    folder: "inbox",
    starred: false,
    important: false,
    unread: false,
  },
  {
    id: 6,
    from: "Michael Smith",
    email: "michael@company.com",
    avatar: "/images/profile/user-5.png",
    subject: "Latin words, combined with a handful.",
    preview: "Latin words, combined with a handful.",
    body: [PARA],
    regards: "Regards, Michael Smith",
    time: "2 days ago",
    label: "Health",
    folder: "inbox",
    starred: true,
    important: false,
    unread: false,
  },
  {
    id: 7,
    from: "Maria Rodriguez",
    email: "maria@company.com",
    avatar: "/images/profile/user-3.png",
    subject: "combined with a handful of model sentence structure.",
    preview: "combined with a handful of model sentence structure.",
    body: [PARA],
    regards: "Regards, Maria Rodriguez",
    time: "4 days ago",
    label: "Social",
    folder: "inbox",
    starred: false,
    important: false,
    unread: false,
  },
  {
    id: 8,
    from: "James Johnson",
    email: "jj@company.com",
    avatar: "/images/profile/user-6.jpg",
    subject: "The Extremes of Good and Evil.",
    preview: "The Extremes of Good and Evil.",
    body: [PARA],
    regards: "Regards, James Johnson",
    time: "4 days ago",
    label: "Promotional",
    folder: "inbox",
    starred: false,
    important: false,
    unread: false,
  },
];

const FOLDERS: { key: FolderKey; label: string; Icon: typeof IconInbox }[] = [
  { key: "inbox", label: "Inbox", Icon: IconInbox },
  { key: "sent", label: "Sent", Icon: IconSend },
  { key: "draft", label: "Draft", Icon: IconFileText },
  { key: "spam", label: "Spam", Icon: IconInbox },
  { key: "trash", label: "Trash", Icon: IconTrash },
];

const SORT_BY: { key: FilterKey; label: string; Icon: typeof IconStar }[] = [
  { key: "starred", label: "Starred", Icon: IconStar },
  { key: "important", label: "Important", Icon: IconAlertCircle },
];

const LABELS: LabelKey[] = ["Promotional", "Social", "Health"];

function useLabelStyle() {
  const theme = useTheme();
  return useMemo(
    () =>
      ({
        ...LABEL_STYLE_BASE,
        Promotional: {
          main: theme.palette.primary.main,
          bg: theme.palette.primary.light as string,
        },
      }) satisfies Record<LabelKey, { main: string; bg: string }>,
    [theme.palette.primary.main, theme.palette.primary.light]
  );
}

function LabelChip({ label }: { label: LabelKey }) {
  const styles = useLabelStyle();
  const c = styles[label];
  return (
    <Chip
      label={label}
      size="small"
      sx={{
        height: 22,
        fontWeight: 600,
        fontSize: 11,
        flexShrink: 0,
        bgcolor: c.main,
        color: "#fff",
        "& .MuiChip-label": { px: 1 },
      }}
    />
  );
}

export default function EmailApp() {
  const theme = useTheme();
  const LABEL_STYLE = useLabelStyle();
  const lgMatch = useMediaQuery(theme.breakpoints.up("lg"));
  const mdMatch = useMediaQuery(theme.breakpoints.up("md"));
  const [lgUp, setLgUp] = useState(false);
  const [mdUp, setMdUp] = useState(false);
  useEffect(() => {
    setLgUp(lgMatch);
    setMdUp(mdMatch);
  }, [lgMatch, mdMatch]);

  const [emails, setEmails] = useState(SEED);
  const [filter, setFilter] = useState<FilterKey>("inbox");
  const [selectedId, setSelectedId] = useState<number | null>(SEED[0].id);
  const [query, setQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [composeOpen, setComposeOpen] = useState(false);
  const [checked, setChecked] = useState<number[]>([]);
  const [compose, setCompose] = useState({ to: "", subject: "", body: "" });

  const filtered = useMemo(() => {
    let list = emails;
    if (filter === "starred") list = list.filter((e) => e.starred);
    else if (filter === "important") list = list.filter((e) => e.important);
    else if (filter === "Promotional" || filter === "Social" || filter === "Health") {
      list = list.filter((e) => e.label === filter);
    } else {
      list = list.filter((e) => e.folder === filter);
    }

    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (e) =>
        e.from.toLowerCase().includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.preview.toLowerCase().includes(q)
    );
  }, [emails, filter, query]);

  const selected =
    emails.find((e) => e.id === selectedId) ?? filtered[0] ?? null;

  const selectFilter = (key: FilterKey) => {
    setFilter(key);
    setFilterOpen(false);
  };

  const selectMail = (id: number) => {
    setSelectedId(id);
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, unread: false } : e))
    );
  };

  const toggleStar = (id: number) => {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e))
    );
  };

  const toggleImportant = (id: number) => {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, important: !e.important } : e))
    );
  };

  const moveToTrash = (id: number) => {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, folder: "trash" } : e))
    );
    if (selectedId === id) {
      const next = filtered.find((e) => e.id !== id);
      setSelectedId(next?.id ?? null);
    }
  };

  const toggleCheck = (id: number) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const sendCompose = () => {
    if (!compose.to.trim() && !compose.subject.trim()) {
      setComposeOpen(false);
      return;
    }
    const id = Math.max(0, ...emails.map((e) => e.id)) + 1;
    setEmails((prev) => [
      {
        id,
        from: "Me",
        email: compose.to || "recipient@example.com",
        avatar: "/images/profile/user-1.jpg",
        subject: compose.subject || "(no subject)",
        preview: compose.body.slice(0, 40) || "Sent message",
        body: [compose.body || PARA],
        regards: "Regards, Me",
        time: "Just now",
        label: "Promotional",
        folder: "sent",
        starred: false,
        important: false,
        unread: false,
      },
      ...prev,
    ]);
    setCompose({ to: "", subject: "", body: "" });
    setComposeOpen(false);
    setFilter("sent");
    setSelectedId(id);
  };

  const navBtnSx = {
    mx: 1.25,
    mb: 0.25,
    py: 0.9,
    px: 1.5,
    borderRadius: "8px",
    color: "text.primary",
    "&.Mui-selected": {
      bgcolor: "primary.light",
      color: "primary.main",
      "&:hover": { bgcolor: "primary.light" },
    },
    "&:hover": { bgcolor: "action.hover" },
  };

  const filterNav = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ px: 2, pt: 2.5, pb: 1.5 }}>
        <Button
          fullWidth
          variant="contained"
          onClick={() => {
            setComposeOpen(true);
            setFilterOpen(false);
          }}
          sx={{
            py: 1.15,
            fontWeight: 600,
            borderRadius: "25px",
            boxShadow: "none",
            textTransform: "none",
            fontSize: 15,
          }}
        >
          Compose
        </Button>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", pb: 2 }}>
        <List disablePadding>
          {FOLDERS.map(({ key, label, Icon }) => (
            <ListItemButton
              key={key}
              selected={filter === key}
              onClick={() => selectFilter(key)}
              sx={navBtnSx}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>
                <Icon size={20} stroke={1.5} />
              </ListItemIcon>
              <ListItemText
                primary={label}
                slotProps={{
                  primary: { sx: { fontSize: 14, fontWeight: 500 } },
                }}
              />
            </ListItemButton>
          ))}
        </List>

        <Typography
          color="text.primary"
          sx={{
            display: "block",
            px: 2.75,
            mt: 2,
            mb: 0.75,
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Sort By
        </Typography>
        <List disablePadding>
          {SORT_BY.map(({ key, label, Icon }) => (
            <ListItemButton
              key={key}
              selected={filter === key}
              onClick={() => selectFilter(key)}
              sx={navBtnSx}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>
                <Icon size={20} stroke={1.5} />
              </ListItemIcon>
              <ListItemText
                primary={label}
                slotProps={{
                  primary: { sx: { fontSize: 14, fontWeight: 500 } },
                }}
              />
            </ListItemButton>
          ))}
        </List>

        <Typography
          color="text.primary"
          sx={{
            display: "block",
            px: 2.75,
            mt: 2,
            mb: 0.75,
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Labels
        </Typography>
        <List disablePadding>
          {LABELS.map((label) => (
            <ListItemButton
              key={label}
              selected={filter === label}
              onClick={() => selectFilter(label)}
              sx={navBtnSx}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <IconFolder
                  size={20}
                  stroke={1.5}
                  color={LABEL_STYLE[label].main}
                  fill={LABEL_STYLE[label].main}
                />
              </ListItemIcon>
              <ListItemText
                primary={label}
                slotProps={{
                  primary: { sx: { fontSize: 14, fontWeight: 500 } },
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Box>
  );

  const mailList = (
    <Box
      sx={{
        width: { xs: "100%", md: LIST_WIDTH },
        minWidth: { md: LIST_WIDTH },
        maxWidth: { md: LIST_WIDTH },
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        borderRight: { md: "1px solid" },
        borderColor: { md: "divider" },
        height: { xs: "auto", md: "100%" },
        maxHeight: { xs: 420, md: "none" },
      }}
    >
      <Box sx={{ p: 2, display: "flex", gap: 1, alignItems: "center" }}>
        {!lgUp && (
          <Fab
            color="primary"
            size="small"
            onClick={() => setFilterOpen(true)}
            sx={{
              width: 30,
              height: 30,
              minHeight: 30,
              flexShrink: 0,
              boxShadow: "none",
              borderRadius: "8px",
            }}
          >
            <IconMenu2 size={16} />
          </Fab>
        )}
        <TextField
          fullWidth
          size="small"
          placeholder="Search emails"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconSearch size={18} stroke={1.5} />
                </InputAdornment>
              ),
            },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "25px",
              bgcolor: "background.paper",
            },
          }}
        />
      </Box>

      <Divider />

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {filtered.length === 0 ? (
          <Typography color="text.secondary" sx={{ textAlign: "center", py: 4 }}>
            No emails found
          </Typography>
        ) : (
          filtered.map((mail, idx) => {
            const active = selected?.id === mail.id;
            return (
              <Box key={mail.id}>
                <Box
                  onClick={() => selectMail(mail.id)}
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1,
                    px: 2,
                    py: 1.75,
                    cursor: "pointer",
                    bgcolor: active ? "primary.light" : "transparent",
                    "&:hover": {
                      bgcolor: active ? "primary.light" : "grey.100",
                    },
                  }}
                >
                  <Checkbox
                    size="small"
                    checked={checked.includes(mail.id)}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => toggleCheck(mail.id)}
                    sx={{ p: 0.25, mt: 0.15 }}
                  />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 0.35,
                      }}
                    >
                      <Typography
                        noWrap
                        sx={{
                          fontWeight: mail.unread ? 700 : 600,
                          fontSize: 14,
                        }}
                      >
                        {mail.from}
                      </Typography>
                      <LabelChip label={mail.label} />
                    </Stack>

                    <Typography
                      color="text.secondary"
                      noWrap
                      sx={{ fontSize: 13, mb: 0.75 }}
                    >
                      {mail.preview}
                    </Typography>

                    <Stack
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={0.25}
                        sx={{ alignItems: "center" }}
                      >
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleStar(mail.id);
                          }}
                          sx={{ p: 0.2 }}
                        >
                          {mail.starred ? (
                            <IconStarFilled size={16} color="#f8c076" />
                          ) : (
                            <IconStar size={16} stroke={1.5} />
                          )}
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleImportant(mail.id);
                          }}
                          sx={{ p: 0.2 }}
                        >
                          <IconAlertCircle
                            size={16}
                            stroke={1.5}
                            color={mail.important ? "#fb977d" : undefined}
                          />
                        </IconButton>
                      </Stack>
                      <Typography variant="caption" color="text.secondary">
                        {mail.time}
                      </Typography>
                    </Stack>
                  </Box>
                </Box>
                {idx < filtered.length - 1 && <Divider />}
              </Box>
            );
          })
        )}
      </Box>
    </Box>
  );

  const readingPane = selected ? (
    <Box
      sx={{
        flex: 1,
        minWidth: 0,
        display: { xs: mdUp || selectedId ? "flex" : "none", md: "flex" },
        flexDirection: "column",
        height: "100%",
      }}
    >
      <Stack
        direction="row"
        spacing={0.25}
        sx={{
          alignItems: "center",
          px: 2,
          py: 1.25,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        {!mdUp && (
          <IconButton size="small" onClick={() => setSelectedId(null)}>
            <IconArrowLeft size={18} />
          </IconButton>
        )}
        <IconButton size="small" onClick={() => toggleStar(selected.id)}>
          {selected.starred ? (
            <IconStarFilled size={18} color="#f8c076" />
          ) : (
            <IconStar size={18} stroke={1.5} />
          )}
        </IconButton>
        <IconButton size="small" onClick={() => toggleImportant(selected.id)}>
          <IconAlertCircle
            size={18}
            stroke={1.5}
            color={selected.important ? "#fb977d" : undefined}
          />
        </IconButton>
        <IconButton size="small" onClick={() => moveToTrash(selected.id)}>
          <IconTrash size={18} stroke={1.5} />
        </IconButton>
      </Stack>

      <Box sx={{ flex: 1, overflowY: "auto", p: { xs: 2.5, md: 3 } }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 3,
          }}
        >
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center" }}
          >
            <Avatar src={selected.avatar} sx={{ width: 48, height: 48 }} />
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: 15 }}>
                {selected.from}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {selected.email}
              </Typography>
            </Box>
          </Stack>
          <LabelChip label={selected.label} />
        </Stack>

        <Typography
          variant="h5"
          sx={{
            color: "text.primary",
            fontWeight: 700,
            mb: 2.5,
            lineHeight: 1.35,
          }}
        >
          {selected.subject}
        </Typography>

        <Typography sx={{ fontWeight: 500, mb: 1.5 }}>
          Hello Andrew,
        </Typography>
        {selected.body.map((p, i) => (
          <Typography
            key={i}
            color="text.secondary"
            sx={{ mb: 1.5, lineHeight: 1.7, fontSize: 14 }}
          >
            {p}
          </Typography>
        ))}
        {selected.regards && (
          <Typography color="text.secondary" sx={{ mb: 3, fontSize: 14 }}>
            {selected.regards}
          </Typography>
        )}

        {selected.attachments?.length ? (
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ fontWeight: 700, fontSize: 15, mb: 1.5 }}>
              Attachments ({selected.attachments.length})
            </Typography>
            <Stack
              direction="row"
              spacing={2}
              useFlexGap
              sx={{ flexWrap: "wrap" }}
            >
              {selected.attachments.map((file) => (
                <Box
                  key={file.name}
                  sx={{
                    width: 120,
                    borderRadius: "12px",
                    border: "1px solid",
                    borderColor: "divider",
                    overflow: "hidden",
                    bgcolor: "background.paper",
                  }}
                >
                  <Box
                    sx={{
                      height: 80,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "grey.100",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={file.icon}
                      alt={file.name}
                      width={40}
                      height={40}
                      style={{ objectFit: "contain" }}
                    />
                  </Box>
                  <Box sx={{ p: 1.25 }}>
                    <Typography noWrap sx={{ fontSize: 12, fontWeight: 600 }}>
                      {file.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {file.size}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </Box>
        ) : null}

        <Stack direction="row" spacing={1.5}>
          <Button
            variant="outlined"
            sx={{
              textTransform: "none",
              borderRadius: "25px",
              px: 2.5,
              borderColor: "divider",
              color: "text.primary",
            }}
          >
            Reply
          </Button>
          <Button
            variant="outlined"
            sx={{
              textTransform: "none",
              borderRadius: "25px",
              px: 2.5,
              borderColor: "divider",
              color: "text.primary",
            }}
          >
            Forward
          </Button>
        </Stack>
      </Box>
    </Box>
  ) : (
    <Box
      sx={{
        flex: 1,
        display: { xs: "none", md: "flex" },
        alignItems: "center",
        justifyContent: "center",
        color: "text.secondary",
      }}
    >
      <Typography>Select an email to read</Typography>
    </Box>
  );

  return (
    <>
      <BlankCard>
        <Box
          sx={{
            display: "flex",
            overflow: "hidden",
            p: 0,
            minHeight: { xs: 560, md: "calc(100vh - 200px)" },
            height: { lg: "calc(100vh - 170px)" },
          }}
        >
          {lgUp ? (
            <Box
              sx={{
                width: FILTER_WIDTH,
                flexShrink: 0,
                borderRight: "1px solid",
                borderColor: "divider",
              }}
            >
              {filterNav}
            </Box>
          ) : (
            <Drawer
              open={filterOpen}
              onClose={() => setFilterOpen(false)}
              ModalProps={{ keepMounted: true }}
              slotProps={{
                paper: {
                  sx: {
                    width: "85%",
                    maxWidth: FILTER_WIDTH,
                    borderRadius: "13px",
                    m: 1,
                    height: "calc(100% - 16px)",
                  },
                },
              }}
            >
              {filterNav}
            </Drawer>
          )}

          {mailList}
          {readingPane}
        </Box>
      </BlankCard>

      <Dialog
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        fullWidth
        maxWidth="md"
        slotProps={{ paper: { sx: { borderRadius: "18px" } } }}
      >
        <DialogTitle
          sx={{
            bgcolor: "grey.100",
            fontWeight: 600,
            fontSize: "1.1rem",
            py: 2,
          }}
        >
          New Message
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              placeholder="Recipients"
              value={compose.to}
              onChange={(e) => setCompose((c) => ({ ...c, to: e.target.value }))}
            />
            <TextField
              fullWidth
              placeholder="Subject"
              value={compose.subject}
              onChange={(e) =>
                setCompose((c) => ({ ...c, subject: e.target.value }))
              }
            />
            <TextField
              fullWidth
              multiline
              minRows={6}
              placeholder="Message"
              value={compose.body}
              onChange={(e) =>
                setCompose((c) => ({ ...c, body: e.target.value }))
              }
            />
          </Stack>
        </DialogContent>
        <DialogActions
          sx={{ justifyContent: "flex-start", px: 3, pb: 2.5, gap: 1 }}
        >
          <Button
            variant="contained"
            onClick={sendCompose}
            sx={{
              textTransform: "none",
              boxShadow: "none",
              borderRadius: "25px",
              px: 3,
            }}
          >
            Send
          </Button>
          <IconButton size="small">
            <IconPaperclip size={18} />
          </IconButton>
          <IconButton size="small">
            <IconPhoto size={18} />
          </IconButton>
        </DialogActions>
      </Dialog>
    </>
  );
}
