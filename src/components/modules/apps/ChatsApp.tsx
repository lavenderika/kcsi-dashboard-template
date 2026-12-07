"use client";

import { useMemo, useState } from "react";
import {
  Avatar,
  Badge,
  Box,
  Divider,
  FormControl,
  IconButton,
  InputAdornment,
  List,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  IconDotsVertical,
  IconFile,
  IconFileTypePdf,
  IconFileTypeZip,
  IconFileCode,
  IconMenu2,
  IconPaperclip,
  IconPhone,
  IconPhoto,
  IconSearch,
  IconSend,
  IconVideo,
  IconX,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

type ChatStatus = "online" | "busy" | "away" | "offline";

type Contact = {
  id: number;
  name: string;
  role?: string;
  avatar: string;
  status: ChatStatus;
  lastMsg: string;
  time: string;
  unread?: number;
};

type ChatMessage = {
  id: number;
  from: "me" | "them";
  text?: string;
  image?: string;
  time: string;
};

type Attachment = {
  name: string;
  size: string;
  kind: "pdf" | "fig" | "html" | "zip" | "js";
};

const ME = {
  name: "Mathew Anderson",
  role: "Designer",
  avatar: "/images/profile/user-1.png",
};

const CONTACTS: Contact[] = [
  {
    id: 1,
    name: "James Johnson",
    avatar: "/images/profile/user-2.png",
    status: "online",
    lastMsg: "you: Dunketig ziwsurwe litet…",
    time: "5 minutes",
  },
  {
    id: 2,
    name: "Maria Santos",
    avatar: "/images/profile/user-3.png",
    status: "busy",
    lastMsg: "Meeting at 3pm?",
    time: "15 minutes",
  },
  {
    id: 3,
    name: "Alex Rivera",
    avatar: "/images/profile/user-4.png",
    status: "away",
    lastMsg: "Thanks for the update",
    time: "32 minutes",
  },
  {
    id: 4,
    name: "Alya Putri",
    avatar: "/images/profile/user-5.png",
    status: "online",
    lastMsg: "you: Report sudah saya kirim",
    time: "1 hour",
  },
  {
    id: 5,
    name: "Bima Santoso",
    avatar: "/images/profile/user-1.png",
    status: "offline",
    lastMsg: "Oke siap",
    time: "2 hours",
  },
  {
    id: 6,
    name: "David Smith",
    avatar: "/images/profile/user-2.png",
    status: "online",
    lastMsg: "you: See you tomorrow",
    time: "Yesterday",
  },
];

const THREADS: Record<number, ChatMessage[]> = {
  1: [
    {
      id: 1,
      from: "them",
      text: "Lulvav to kippek jazgoczu pus.",
      time: "1 hour ago",
    },
    {
      id: 2,
      from: "them",
      text: "Iw nameno zomwem nociphe gol tempe fenoc dunev judi ibogomar.",
      time: "32 minutes ago",
    },
    {
      id: 3,
      from: "me",
      text: "Dunketig ziwsurwe litet ganuduic jeem.",
      time: "8 minutes ago",
    },
    {
      id: 4,
      from: "me",
      image: "/images/products/product-1.jpg",
      time: "7 minutes ago",
    },
    {
      id: 5,
      from: "them",
      text: "Immi ulbo dolcuzoz gihotuf woho.",
      time: "7 minutes ago",
    },
  ],
};

const ATTACHMENTS: Attachment[] = [
  { name: "service-task.pdf", size: "2MB", kind: "pdf" },
  { name: "homepage-design.fig", size: "3MB", kind: "fig" },
  { name: "about-us.html", size: "1KB", kind: "html" },
  { name: "work-project.zip", size: "20MB", kind: "zip" },
  { name: "custom.js", size: "2MB", kind: "js" },
];

const statusColor = (status: ChatStatus) => {
  if (status === "online") return "success.main";
  if (status === "busy") return "error.main";
  if (status === "away") return "warning.main";
  return "grey.400";
};

function AttachmentIcon({ kind }: { kind: Attachment["kind"] }) {
  if (kind === "pdf") return <IconFileTypePdf size={22} style={{ color: "#fb977d" }} />;
  if (kind === "zip") return <IconFileTypeZip size={22} style={{ color: "#46caeb" }} />;
  if (kind === "js" || kind === "html") return <IconFileCode size={22} style={{ color: "#4bd08b" }} />;
  return <IconFile size={22} style={{ color: "#f8c076" }} />;
}

export default function ChatsApp() {
  const theme = useTheme();
  const lgUp = useMediaQuery(theme.breakpoints.up("lg"));
  const mdUp = useMediaQuery(theme.breakpoints.up("md"));

  const [activeId, setActiveId] = useState(1);
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("recent");
  const [messages, setMessages] = useState<Record<number, ChatMessage[]>>(THREADS);
  const [mobileLeft, setMobileLeft] = useState(false);
  const [mobileDetails, setMobileDetails] = useState(false);
  const [desktopDetails, setDesktopDetails] = useState(true);

  const contacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return CONTACTS;
    return CONTACTS.filter((c) => c.name.toLowerCase().includes(q));
  }, [search]);

  const person = CONTACTS.find((c) => c.id === activeId) ?? CONTACTS[0];
  const thread = messages[activeId] ?? [];

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => ({
      ...prev,
      [activeId]: [
        ...(prev[activeId] ?? []),
        {
          id: Date.now(),
          from: "me",
          text,
          time: "just now",
        },
      ],
    }));
    setDraft("");
  };

  const leftOpen = mdUp || mobileLeft;
  const detailsOpen = lgUp ? desktopDetails : mobileDetails;
  const toggleDetails = () => {
    if (lgUp) setDesktopDetails((v) => !v);
    else setMobileDetails((v) => !v);
  };

  return (
    <BlankCard sx={{ overflow: "hidden" }}>
      <Box
        sx={{
          display: "flex",
          minHeight: { xs: 560, md: 680 },
          height: { lg: "calc(100vh - 200px)" },
          position: "relative",
        }}
      >
        {/* Left: contacts */}
        <Box
          sx={{
            width: { xs: "100%", md: 320 },
            flexShrink: 0,
            display: leftOpen ? "flex" : "none",
            flexDirection: "column",
            borderRight: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
            position: { xs: "absolute", md: "relative" },
            inset: { xs: 0, md: "auto" },
            zIndex: { xs: 3, md: 1 },
            boxShadow: { xs: 6, md: "none" },
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ p: 2, pb: 1, alignItems: "center" }}>
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              variant="dot"
              sx={{
                "& .MuiBadge-badge": {
                  bgcolor: "success.main",
                  boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
                },
              }}
            >
              <Avatar src={ME.avatar} alt={ME.name} sx={{ width: 48, height: 48 }} />
            </Badge>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography fontWeight={600} noWrap>
                {ME.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" noWrap>
                {ME.role}
              </Typography>
            </Box>
            {!mdUp && (
              <IconButton onClick={() => setMobileLeft(false)} size="small">
                <IconX size={18} />
              </IconButton>
            )}
          </Stack>

          <Box sx={{ px: 2, pb: 1.5 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search contacts"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconSearch size={18} />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          <Box sx={{ px: 2, pb: 1 }}>
            <FormControl fullWidth size="small">
              <Select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                displayEmpty
                sx={{
                  borderRadius: "18px",
                  "& .MuiSelect-select": { py: 1 },
                }}
              >
                <MenuItem value="recent">Recent Chats</MenuItem>
                <MenuItem value="unread">Unread</MenuItem>
                <MenuItem value="online">Online</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Divider />

          <List disablePadding sx={{ flex: 1, overflow: "auto", py: 0.5 }}>
            {contacts.map((c) => (
              <ListItemButton
                key={c.id}
                selected={c.id === activeId}
                onClick={() => {
                  setActiveId(c.id);
                  if (!messages[c.id]) {
                    setMessages((prev) => ({
                      ...prev,
                      [c.id]: [
                        {
                          id: 1,
                          from: "them",
                          text: c.lastMsg.replace(/^you:\s*/i, ""),
                          time: c.time,
                        },
                      ],
                    }));
                  }
                  if (!mdUp) setMobileLeft(false);
                }}
                sx={{
                  mx: 1,
                  my: 0.25,
                  borderRadius: "12px",
                  "&.Mui-selected": {
                    bgcolor: "primary.light",
                    "&:hover": { bgcolor: "primary.light" },
                  },
                }}
              >
                <ListItemAvatar sx={{ minWidth: 56 }}>
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    variant="dot"
                    sx={{
                      "& .MuiBadge-badge": {
                        bgcolor: statusColor(c.status),
                        boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
                      },
                    }}
                  >
                    <Avatar src={c.avatar} alt={c.name} />
                  </Badge>
                </ListItemAvatar>
                <ListItemText primary={ <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
                      <Typography fontWeight={600} variant="subtitle2" noWrap>
                        {c.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap>
                        {c.time}
                      </Typography>
                    </Stack>
                  }
                  secondary={
                    <Typography variant="body2" color="text.secondary" noWrap>
                      {c.lastMsg}
                    </Typography>
                  }
                />
              </ListItemButton>
            ))}
          </List>
        </Box>

        {/* Center: conversation */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            bgcolor: "background.paper",
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ px: 2, py: 1.5, borderBottom: "1px solid", borderColor: "divider", minHeight: 72, alignItems: "center" }}>
            {!mdUp && (
              <IconButton onClick={() => setMobileLeft(true)} aria-label="open contacts">
                <IconMenu2 size={20} />
              </IconButton>
            )}
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              variant="dot"
              sx={{
                "& .MuiBadge-badge": {
                  bgcolor: statusColor(person.status),
                  boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
                },
              }}
            >
              <Avatar src={person.avatar} alt={person.name} />
            </Badge>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography fontWeight={600} noWrap>
                {person.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ textTransform: "capitalize" }}>
                {person.status}
              </Typography>
            </Box>
            <IconButton aria-label="phone">
              <IconPhone size={20} />
            </IconButton>
            <IconButton aria-label="video">
              <IconVideo size={20} />
            </IconButton>
            <IconButton aria-label="sidebar" onClick={toggleDetails}>
              <IconDotsVertical size={20} />
            </IconButton>
          </Stack>

          <Box
            sx={{
              flex: 1,
              overflow: "auto",
              p: { xs: 2, md: 3 },
              bgcolor: (t) => (t.palette.mode === "dark" ? "background.default" : "#F0F5F9"),
            }}
          >
            <Stack spacing={2.5}>
              {thread.map((m) => {
                const mine = m.from === "me";
                return (
                  <Stack key={m.id} direction="row" spacing={1.25} sx={{ alignItems: "flex-start", justifyContent: mine ? "flex-end" : "flex-start" }}>
                    {!mine && (
                      <Avatar src={person.avatar} alt={person.name} sx={{ width: 40, height: 40, mt: 2.5 }} />
                    )}
                    <Box sx={{ maxWidth: { xs: "85%", md: "70%" } }}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", mb: 0.5, textAlign: mine ? "right" : "left" }}
                      >
                        {mine ? m.time : `${person.name}, ${m.time}`}
                      </Typography>
                      {m.image ? (
                        <Box
                          component="img"
                          src={m.image}
                          alt="attachment"
                          sx={{
                            display: "block",
                            width: "100%",
                            maxWidth: 280,
                            borderRadius: "12px",
                            ml: mine ? "auto" : 0,
                          }}
                        />
                      ) : (
                        <Box
                          sx={{
                            px: 2,
                            py: 1.25,
                            borderRadius: "12px",
                            bgcolor: mine ? "primary.light" : "background.paper",
                            color: "text.primary",
                            boxShadow: mine ? "none" : "0 1px 3px rgba(37,83,185,.06)",
                          }}
                        >
                          <Typography variant="body2">{m.text}</Typography>
                        </Box>
                      )}
                    </Box>
                  </Stack>
                );
              })}
            </Stack>
          </Box>

          <Stack direction="row" spacing={0.5} sx={{ p: 2, borderTop: "1px solid", borderColor: "divider", bgcolor: "background.paper", alignItems: "center" }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Type a Message"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />
            <IconButton color="primary" aria-label="send" onClick={sendMessage}>
              <IconSend size={20} />
            </IconButton>
            <IconButton aria-label="attach image">
              <IconPhoto size={20} />
            </IconButton>
            <IconButton aria-label="attach file">
              <IconPaperclip size={20} />
            </IconButton>
          </Stack>
        </Box>

        {/* Right: media & attachments */}
        {detailsOpen && (
          <Box
            sx={{
              width: { xs: "100%", md: 280 },
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              borderLeft: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
            position: { xs: "absolute", lg: "relative" },
            inset: { xs: 0, lg: "auto" },
            zIndex: { xs: 4, lg: 1 },
            boxShadow: { xs: 6, lg: "none" },
            p: 2.5,
            overflow: "auto",
          }}
          >
            {!lgUp && (
              <Stack direction="row" sx={{ mb: 1, justifyContent: "flex-end" }}>
                <IconButton onClick={() => setMobileDetails(false)} size="small">
                  <IconX size={18} />
                </IconButton>
              </Stack>
            )}

            <Typography fontWeight={600} sx={{ mb: 1.5 }}>
              Media (1)
            </Typography>
            <Box
              component="img"
              src="/images/products/product-1.jpg"
              alt="Shared media"
              sx={{
                width: 88,
                height: 88,
                objectFit: "cover",
                borderRadius: "12px",
                mb: 3,
              }}
            />

            <Typography fontWeight={600} sx={{ mb: 1.5 }}>
              Attachments ({ATTACHMENTS.length})
            </Typography>
            <Stack spacing={1.5}>
              {ATTACHMENTS.map((file) => (
                <Stack key={file.name} direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: "10px",
                      bgcolor: "grey.100",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <AttachmentIcon kind={file.kind} />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="subtitle2" fontWeight={600} noWrap>
                      {file.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {file.size}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}
      </Box>
    </BlankCard>
  );
}
