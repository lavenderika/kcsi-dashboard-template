"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  IconCheck,
  IconMenu2,
  IconSearch,
  IconTrash,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

type NoteColor = {
  id: string;
  main: string;
  light: string;
};

const NOTE_COLORS_BASE: NoteColor[] = [
  { id: "warning", main: "#f8c076", light: "#fff6ea" },
  { id: "info", main: "#46caeb", light: "#e1f5fa" },
  { id: "error", main: "#fb977d", light: "#ffede9" },
  { id: "success", main: "#4bd08b", light: "#dffff3" },
  { id: "primary", main: "#0085db", light: "#e5f3fb" },
];

type Note = {
  id: number;
  title: string;
  date: string;
  colorId: string;
};

const SEED: Note[] = [
  {
    id: 1,
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    date: "6/4/2023",
    colorId: "info",
  },
  {
    id: 2,
    title:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit,",
    date: "6/3/2023",
    colorId: "error",
  },
  {
    id: 3,
    title:
      "consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur?",
    date: "6/2/2023",
    colorId: "warning",
  },
  {
    id: 4,
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    date: "6/4/2023",
    colorId: "success",
  },
];

const DRAWER_WIDTH = 260;

function colorOf(id: string, primaryMain: string, primaryLight: string) {
  const colors = NOTE_COLORS_BASE.map((c) =>
    c.id === "primary" ? { ...c, main: primaryMain, light: primaryLight } : c
  );
  return colors.find((c) => c.id === id) ?? colors[1];
}

function formatDate(d = new Date()) {
  return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
}

export default function NotesApp() {
  const theme = useTheme();
  const lgUp = useMediaQuery(theme.breakpoints.up("lg"));
  const primaryMain = theme.palette.primary.main;
  const primaryLight = theme.palette.primary.light as string;
  const noteColors = useMemo(
    () =>
      NOTE_COLORS_BASE.map((c) =>
        c.id === "primary" ? { ...c, main: primaryMain, light: primaryLight } : c
      ),
    [primaryMain, primaryLight]
  );

  const [notes, setNotes] = useState(SEED);
  const [selectedId, setSelectedId] = useState<number | null>(SEED[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((n) => n.title.toLowerCase().includes(q));
  }, [notes, query]);

  const selected = notes.find((n) => n.id === selectedId) ?? null;

  const selectNote = (id: number) => {
    setSelectedId(id);
    setMobileOpen(false);
  };

  const addNote = () => {
    const id = Math.max(0, ...notes.map((n) => n.id)) + 1;
    const note: Note = {
      id,
      title: "New Note",
      date: formatDate(),
      colorId: "primary",
    };
    setNotes((prev) => [note, ...prev]);
    setSelectedId(id);
    setMobileOpen(false);
  };

  const deleteNote = (id: number) => {
    setNotes((prev) => {
      const next = prev.filter((n) => n.id !== id);
      if (selectedId === id) setSelectedId(next[0]?.id ?? null);
      return next;
    });
  };

  const updateTitle = (title: string) => {
    if (!selected) return;
    setNotes((prev) =>
      prev.map((n) => (n.id === selected.id ? { ...n, title } : n))
    );
  };

  const updateColor = (colorId: string) => {
    if (!selected) return;
    setNotes((prev) =>
      prev.map((n) => (n.id === selected.id ? { ...n, colorId } : n))
    );
  };

  const notesList = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ px: 2, pt: 2, pb: 1 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search Notes"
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
            },
          }}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 2,
          py: 1.5,
        }}
      >
        <Typography variant="h6" fontWeight={600}>
          All Notes
        </Typography>
        {!lgUp && (
          <IconButton size="small" onClick={() => setMobileOpen(false)}>
            <IconMenu2 size={18} />
          </IconButton>
        )}
      </Box>

      <Box
        sx={{
          flex: 1,
          overflow: "auto",
          px: 2,
          pb: 2,
          maxHeight: { xs: "70vh", lg: "calc(100vh - 250px)" },
        }}
      >
        {filtered.length === 0 ? (
          <Typography color="textSecondary" sx={{ mt: 4, fontSize: 14, textAlign: "center" }}>
            No Notes Found!
          </Typography>
        ) : (
          <Stack spacing={1.5}>
            {filtered.map((note) => {
              const color = colorOf(note.colorId, primaryMain, primaryLight);
              const active = note.id === selectedId;
              return (
                <Box
                  key={note.id}
                  onClick={() => selectNote(note.id)}
                  sx={{
                    bgcolor: color.light,
                    borderRadius: "18px",
                    p: 2,
                    cursor: "pointer",
                    border: active ? `1px solid ${color.main}` : "1px solid transparent",
                    transition: "box-shadow .15s ease",
                    "&:hover": {
                      boxShadow: "0 2px 6px rgba(37,83,185,.12)",
                    },
                  }}
                >
                  <Typography
                    variant="h6"
                    fontWeight={600}
                    sx={{
                      fontSize: "0.875rem",
                      lineHeight: 1.4,
                      mb: 1.5,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {note.title}
                  </Typography>
                  <Stack
                    direction="row"
                    sx={{ alignItems: "center", justifyContent: "space-between" }}
                  >
                    <Typography variant="body2" color="textSecondary">
                      {note.date}
                    </Typography>
                    <IconButton
                      aria-label="delete"
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNote(note.id);
                      }}
                    >
                      <IconTrash size={16} />
                    </IconButton>
                  </Stack>
                </Box>
              );
            })}
          </Stack>
        )}
      </Box>
    </Box>
  );

  return (
    <BlankCard
      sx={{
        display: "flex",
        p: 0,
        overflow: "hidden",
        maxHeight: 700,
        height: { sm: "100vh", lg: "calc(100vh - 250px)" },
      }}
    >
      {/* Left notes list */}
      {lgUp ? (
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            zIndex: 1,
            "& .MuiDrawer-paper": {
              position: "relative",
              width: DRAWER_WIDTH,
              borderRadius: 0,
              borderRight: "1px solid",
              borderColor: "divider",
              boxShadow: "none",
            },
          }}
        >
          {notesList}
        </Drawer>
      ) : (
        <Drawer
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": {
              width: DRAWER_WIDTH,
              borderRadius: 0,
              boxShadow: "0 2px 6px rgba(37,83,185,.1)",
            },
          }}
        >
          {notesList}
        </Drawer>
      )}

      {/* Right detail / editor */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <Stack
          direction="row"
          sx={{
            p: 2,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {!lgUp ? (
            <IconButton onClick={() => setMobileOpen(true)}>
              <IconMenu2 size={22} />
            </IconButton>
          ) : (
            <Box />
          )}
          <Button
            variant="contained"
            disableElevation
            onClick={addNote}
            sx={{
              borderRadius: "25px",
              boxShadow: "none",
              bgcolor: "primary.main",
              textTransform: "none",
              "&:hover": { bgcolor: "primary.main", boxShadow: "none" },
            }}
          >
            Add Note
          </Button>
        </Stack>

        <Divider />

        {selected ? (
          <Box sx={{ p: 3, flex: 1, overflow: "auto" }}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
              Edit Note
            </Typography>
            <TextField
              fullWidth
              multiline
              minRows={5}
              placeholder="Edit Note"
              value={selected.title}
              onChange={(e) => updateTitle(e.target.value)}
              sx={{
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "13px",
                },
              }}
            />

            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
              Change Note Color
            </Typography>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              {noteColors.map((c) => {
                const active = selected.colorId === c.id;
                return (
                  <Box
                    key={c.id}
                    component="button"
                    type="button"
                    aria-label={`color-${c.id}`}
                    onClick={() => updateColor(c.id)}
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      bgcolor: c.main,
                      border: active
                        ? "2px solid #111c2d"
                        : "2px solid transparent",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      p: 0,
                      color: "#fff",
                    }}
                  >
                    {active ? <IconCheck size={14} stroke={3} /> : null}
                  </Box>
                );
              })}
            </Stack>
          </Box>
        ) : (
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
            }}
          >
            <Typography variant="h5" color="textSecondary" fontWeight={500}>
              Select a Note
            </Typography>
          </Box>
        )}
      </Box>
    </BlankCard>
  );
}
