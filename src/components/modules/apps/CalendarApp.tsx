"use client";

import { useCallback, useMemo, useState } from "react";
import {
  Box,
  Button,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  InputAdornment,
  Stack,
  Typography,
} from "@mui/material";
import {
  Calendar,
  dateFnsLocalizer,
  type EventProps,
  type SlotInfo,
  type View,
  Views,
} from "react-big-calendar";
import { format, getDay, parse, startOfWeek } from "date-fns";
import { enUS } from "date-fns/locale";
import { IconCalendar, IconCheck } from "@tabler/icons-react";
import "react-big-calendar/lib/css/react-big-calendar.css";
import BlankCard from "@/components/shared/BlankCard";
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";

type EventColor = "azure" | "green" | "red" | "default" | "warning";

type CalEvent = {
  id: number;
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
  color: EventColor;
};

type DialogMode = "add" | "edit" | null;

const locales = { "en-US": enUS };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }),
  getDay,
  locales,
});

const COLOR_OPTIONS: { id: EventColor; value: string }[] = [
  { id: "azure", value: "#1A97F5" },
  { id: "green", value: "#39B69A" },
  { id: "red", value: "#FC4B6C" },
  { id: "default", value: "#615DFF" },
  { id: "warning", value: "#FDD43F" },
];

const Y = 2026;
const M = 11;

const SEED: CalEvent[] = [
  {
    id: 1,
    title: "Twice event For two Days",
    start: new Date(Y, M, 3),
    end: new Date(Y, M, 5),
    allDay: true,
    color: "default",
  },
  {
    id: 2,
    title: "Lunch with Mr.Raw",
    start: new Date(Y, M, 4),
    end: new Date(Y, M, 5),
    allDay: true,
    color: "azure",
  },
  {
    id: 3,
    title: "Going For Party of Sahs",
    start: new Date(Y, M, 7, 10, 0),
    end: new Date(Y, M, 7, 14, 30),
    color: "azure",
  },
  {
    id: 4,
    title: "Learn ReactJs",
    start: new Date(Y, M, 9, 10, 0),
    end: new Date(Y, M, 9, 14, 30),
    color: "green",
  },
  {
    id: 5,
    title: "Launching MaterialArt Angular",
    start: new Date(Y, M, 13, 10, 0),
    end: new Date(Y, M, 13, 12, 30),
    color: "red",
  },
  {
    id: 6,
    title: "Research of making own Browser",
    start: new Date(Y, M, 19),
    end: new Date(Y, M, 22),
    allDay: true,
    color: "default",
  },
  {
    id: 7,
    title: "Learn Ionic",
    start: new Date(Y, M, 23),
    end: new Date(Y, M, 25),
    allDay: true,
    color: "warning",
  },
];

function EventComponent({ event }: EventProps<CalEvent>) {
  return <span>{event.title}</span>;
}

function toInputDate(value: Date | null) {
  if (!value) return "";
  return format(value, "yyyy-MM-dd");
}

function fromInputDate(value: string) {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function toDisplayEnd(end: Date, allDay?: boolean) {
  if (!allDay) return end;
  const d = new Date(end);
  d.setDate(d.getDate() - 1);
  return d;
}

function toStoredEnd(end: Date, allDay?: boolean) {
  if (!allDay) return end;
  const d = new Date(end);
  d.setDate(d.getDate() + 1);
  return d;
}

export default function CalendarApp() {
  const [events, setEvents] = useState<CalEvent[]>(SEED);
  const [view, setView] = useState<View>(Views.MONTH);
  const [date, setDate] = useState(new Date(Y, M, 1));

  const [mode, setMode] = useState<DialogMode>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [color, setColor] = useState<EventColor>("default");
  const [allDay, setAllDay] = useState(true);

  const eventPropGetter = useCallback((event: CalEvent) => {
    return { className: `event-${event.color}` };
  }, []);

  const components = useMemo(
    () => ({
      event: EventComponent,
    }),
    [],
  );

  const closeDialog = useCallback(() => {
    setMode(null);
    setEditingId(null);
    setTitle("");
    setStartDate(null);
    setEndDate(null);
    setColor("default");
    setAllDay(true);
  }, []);

  const openAddForRange = useCallback((start: Date, end?: Date) => {
    setMode("add");
    setEditingId(null);
    setTitle("");
    setStartDate(start);
    setEndDate(end ?? start);
    setColor("default");
    setAllDay(true);
  }, []);

  const openAdd = useCallback(
    (slot: SlotInfo) => {
      const multi =
        slot.action === "select" && Boolean(slot.slots && slot.slots.length > 1);
      openAddForRange(
        slot.start,
        multi ? toDisplayEnd(slot.end, true) : slot.start,
      );
    },
    [openAddForRange],
  );

  const openEdit = useCallback((event: CalEvent) => {
    setMode("edit");
    setEditingId(event.id);
    setTitle(event.title);
    setStartDate(event.start);
    setEndDate(toDisplayEnd(event.end, event.allDay));
    setColor(event.color);
    setAllDay(Boolean(event.allDay));
  }, []);

  const handleSave = useCallback(() => {
    if (!title.trim() || !startDate || !endDate) return;
    const start = startDate;
    const end = toStoredEnd(endDate, allDay);
    if (mode === "add") {
      setEvents((prev) => [
        ...prev,
        {
          id: Date.now(),
          title: title.trim(),
          start,
          end,
          allDay,
          color,
        },
      ]);
    } else if (mode === "edit" && editingId != null) {
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === editingId
            ? { ...ev, title: title.trim(), start, end, allDay, color }
            : ev,
        ),
      );
    }
    closeDialog();
  }, [allDay, closeDialog, color, editingId, endDate, mode, startDate, title]);

  const handleDelete = useCallback(() => {
    if (editingId == null) return;
    setEvents((prev) => prev.filter((ev) => ev.id !== editingId));
    closeDialog();
  }, [closeDialog, editingId]);

  const canSubmit = Boolean(title.trim() && startDate && endDate);

  return (
    <>
      <BlankCard>
        <CardContent sx={{ p: "30px !important" }}>
          <Box
            sx={{
              height: { xs: 560, md: 720 },
              "& .rbc-month-row + .rbc-month-row, & .rbc-day-bg + .rbc-day-bg, & .rbc-header, & .rbc-month-view, & .rbc-time-content > * + * > *":
                {
                  borderColor: "#e5eaef !important",
                },
              "& .rbc-off-range-bg": {
                backgroundColor: "transparent",
              },
              "& .rbc-toolbar": {
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
                mb: 2,
              },
              "& .rbc-toolbar .rbc-toolbar-label": {
                flexGrow: 1,
                textAlign: "center",
                fontWeight: 600,
                fontSize: "1.125rem",
                color: "#111c2d",
              },
              "& .rbc-btn-group": {
                display: "inline-flex",
              },
              "& .rbc-toolbar button": {
                color: "#111c2d !important",
                borderColor: "#e5eaef !important",
                borderRadius: "7px",
                px: 1.5,
                py: 0.75,
                fontFamily: "inherit",
                fontSize: "0.875rem",
              },
              "& .rbc-toolbar button:hover, & .rbc-toolbar button:focus": {
                color: "#111c2d !important",
                backgroundColor: "#f6f9fc !important",
                borderColor: "#e5eaef !important",
              },
              "& .rbc-toolbar button:active, & .rbc-toolbar button.rbc-active, & .rbc-toolbar button:active:hover, & .rbc-toolbar button.rbc-active:hover, & .rbc-toolbar button.rbc-active:focus":
                {
                  color: "#111c2d !important",
                  backgroundColor: "rgba(0, 0, 0, 0.08) !important",
                  borderColor: "#e5eaef !important",
                  boxShadow: "none !important",
                },
              "& .rbc-today": {
                backgroundColor: "rgba(0, 133, 219, 0.12) !important",
              },
              "& .rbc-event": {
                border: "none",
                borderRadius: "5px",
                padding: "2px 5px",
                color: "#fff",
                cursor: "pointer",
              },
              "& .rbc-event.event-default": { backgroundColor: "#615DFF" },
              "& .rbc-event.event-azure": { backgroundColor: "#1A97F5" },
              "& .rbc-event.event-green": { backgroundColor: "#39B69A" },
              "& .rbc-event.event-red": { backgroundColor: "#FC4B6C" },
              "& .rbc-event.event-warning": { backgroundColor: "#FDD43F" },
              "& .rbc-show-more": {
                color: "primary.main",
                fontWeight: 600,
              },
              "& .rbc-header": {
                py: 1.25,
                fontWeight: 600,
                color: "#111c2d",
              },
              "& .rbc-date-cell": {
                color: "#111c2d",
                p: 0.75,
              },
              "& .rbc-day-bg": {
                cursor: "pointer",
              },
            }}
          >
            <Calendar
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              style={{ height: "100%" }}
              views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
              defaultView={Views.MONTH}
              view={view}
              onView={setView}
              date={date}
              onNavigate={setDate}
              selectable
              popup
              longPressThreshold={10}
              eventPropGetter={eventPropGetter}
              components={components}
              onSelectSlot={openAdd}
              onSelectEvent={openEdit}
              onDrillDown={(day) => openAddForRange(day)}
            />
          </Box>
        </CardContent>
      </BlankCard>

      <Dialog open={mode !== null} onClose={closeDialog} fullWidth slotProps={{ paper: { sx: { width: "100%", maxWidth: 480, borderRadius: "24px", boxShadow: "0 12px 40px rgba(37, 83, 185, 0.16)", overflow: "visible", maxHeight: "none", m: 2, }, }, }} sx={{ maxWidth: false }}>
        <DialogTitle
          sx={{
            px: 4,
            pt: 3.5,
            pb: 0.5,
            fontWeight: 700,
            fontSize: "1.35rem",
            color: "#111c2d",
            lineHeight: 1.4,
          }}
        >
          {mode === "edit" ? "Update Event" : "Add Event"}
        </DialogTitle>
        <DialogContent
          sx={{
            px: 4,
            pt: "8px !important",
            pb: 1,
            overflow: "visible",
          }}
        >
          <Typography
            variant="body2"
            sx={{ mb: 3, color: "#7C8FAC", lineHeight: 1.55 }}
          >
            {mode === "edit"
              ? "To Edit/Update Event kindly change the title and choose the event color and press the update button"
              : "To add Event kindly fillup the title and choose the event color and press the add button"}
          </Typography>

          <Stack spacing={2.75}>
            <CustomTextField
              label="Event Title"
              placeholder="Event Title"
              fullWidth
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <CustomTextField
              label="Start Date"
              type="date"
              fullWidth
              value={toInputDate(startDate)}
              onChange={(e) => setStartDate(fromInputDate(e.target.value))}
              InputLabelProps={{ shrink: true }}
              sx={{
                "& input[type='date']::-webkit-calendar-picker-indicator": {
                  opacity: 0,
                  position: "absolute",
                  right: 12,
                  width: 28,
                  height: 28,
                  cursor: "pointer",
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconCalendar size={18} color="#7C8FAC" />
                  </InputAdornment>
                ),
              }}
            />

            <CustomTextField
              label="End Date"
              type="date"
              fullWidth
              value={toInputDate(endDate)}
              onChange={(e) => setEndDate(fromInputDate(e.target.value))}
              InputLabelProps={{ shrink: true }}
              inputProps={{
                min: toInputDate(startDate) || undefined,
              }}
              sx={{
                "& input[type='date']::-webkit-calendar-picker-indicator": {
                  opacity: 0,
                  position: "absolute",
                  right: 12,
                  width: 28,
                  height: 28,
                  cursor: "pointer",
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconCalendar size={18} color="#7C8FAC" />
                  </InputAdornment>
                ),
              }}
            />

            <Box>
              <Typography
                variant="subtitle2"
                fontWeight={600}
                sx={{ mb: 1.75, color: "#111c2d" }}
              >
                Select Event Color
              </Typography>
              <Stack direction="row" spacing={1.75}>
                {COLOR_OPTIONS.map((opt) => {
                  const selected = color === opt.id;
                  return (
                    <Box
                      key={opt.id}
                      onClick={() => setColor(opt.id)}
                      sx={{
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                        bgcolor: opt.value,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: selected
                          ? `0 0 0 2px #fff, 0 0 0 4px ${opt.value}`
                          : "none",
                      }}
                    >
                      {selected && (
                        <IconCheck size={14} color="#fff" stroke={3} />
                      )}
                    </Box>
                  );
                })}
              </Stack>
            </Box>
          </Stack>
        </DialogContent>

        <DialogActions
          sx={{
            px: 4,
            pt: 2.5,
            pb: 3.5,
            gap: 1.25,
            flexWrap: "wrap",
          }}
        >
          <Button
            onClick={closeDialog}
            sx={{
              minWidth: 88,
              px: 2.5,
              bgcolor: "primary.light",
              color: "primary.main",
              borderRadius: "25px",
              boxShadow: "none",
              "&:hover": { bgcolor: "#d6ebf8", boxShadow: "none" },
            }}
          >
            Cancel
          </Button>
          {mode === "edit" && (
            <Button
              onClick={handleDelete}
              sx={{
                minWidth: 88,
                px: 2.5,
                bgcolor: "#fb977d",
                color: "#fff",
                borderRadius: "25px",
                boxShadow: "none",
                "&:hover": { bgcolor: "#f88466", boxShadow: "none" },
              }}
            >
              Delete
            </Button>
          )}
          <Button
            variant="contained"
            disabled={!canSubmit}
            onClick={handleSave}
            sx={{
              minWidth: 120,
              px: 2.5,
              bgcolor: "primary.main",
              borderRadius: "25px",
              boxShadow: "none",
              "&.Mui-disabled": {
                bgcolor: "#DFE5EF",
                color: "#7C8FAC",
              },
              "&:hover": { bgcolor: "#0076c4", boxShadow: "none" },
            }}
          >
            {mode === "edit" ? "Update Event" : "Add Event"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
