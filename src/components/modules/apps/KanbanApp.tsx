"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  DragDropContext,
  Draggable,
  Droppable,
  type DraggableProvidedDragHandleProps,
  type DropResult,
} from "@hello-pangea/dnd";
import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  IconBold,
  IconCalendar,
  IconCircle,
  IconCode,
  IconDotsVertical,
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
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";

type Category =
  | "Design"
  | "Mobile"
  | "UX Stage"
  | "Research"
  | "Data Science"
  | "Branding";

type Task = {
  id: string;
  title: string;
  description?: string;
  date: string;
  category: Category;
  image?: string;
};

type Column = {
  id: string;
  name: string;
  bg: string;
  tasks: Task[];
};

type TaskFormValues = {
  title: string;
  description: string;
  image: string;
  category: Category | "";
};

type TaskDialogState =
  | { mode: "add"; columnId: string }
  | { mode: "edit"; columnId: string; taskId: string }
  | null;

const CATEGORIES: Category[] = [
  "Design",
  "Mobile",
  "UX Stage",
  "Research",
  "Data Science",
  "Branding",
];

const CATEGORY_COLOR: Record<Category, string> = {
  Design: "#4bd08b",
  Mobile: "primary.main",
  "UX Stage": "#f8c076",
  Research: "#707a82",
  "Data Science": "#fb977d",
  Branding: "#4bd08b",
};

const EMPTY_FORM: TaskFormValues = {
  title: "",
  description: "",
  image: "",
  category: "",
};

function htmlHasText(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
    .length > 0;
}

function ImageUpload({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = useCallback(
    (list: FileList | null) => {
      const file = list?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") onChange(reader.result);
      };
      reader.readAsDataURL(file);
    },
    [onChange],
  );

  return (
    <Box>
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
          fontSize: 12,
          bgcolor: dragging ? "primary.light" : "primary.light",
          color: "primary.main",
          py: "36px",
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
          accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
          hidden
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <Typography sx={{ fontSize: 12, color: "primary.main" }}>
          Drag &apos;n&apos; drop an image here, or click to upload
        </Typography>
      </Box>

      {value ? (
        <Box sx={{ mt: 2 }}>
          <Stack direction="row" sx={{ mb: 1, alignItems: "center", justifyContent: "space-between" }}>
            <Typography variant="subtitle1" fontWeight={600}>
              Image Preview:
            </Typography>
            <Button
              size="small"
              color="error"
              onClick={() => onChange("")}
              sx={{ borderRadius: "25px" }}
            >
              Remove
            </Button>
          </Stack>
          <Box
            component="img"
            src={value}
            alt="Image Preview"
            sx={{
              display: "block",
              width: "100%",
              maxHeight: 180,
              objectFit: "cover",
              borderRadius: "12px",
            }}
          />
        </Box>
      ) : null}
    </Box>
  );
}

function RichTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = value || "";
    }
    // Seed once on mount; parent remounts via key when dialog opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
        aria-label="Task text"
        suppressContentEditableWarning
        onInput={() => onChange(editorRef.current?.innerHTML ?? "")}
        data-placeholder={!htmlHasText(value) ? "Type here..." : undefined}
        sx={{
          minHeight: 200,
          maxHeight: 320,
          overflowY: "auto",
          px: 2,
          py: 1.5,
          outline: "none",
          fontSize: "0.875rem",
          lineHeight: 1.6,
          '&[data-placeholder]:empty:before': {
            content: "attr(data-placeholder)",
            color: "text.disabled",
          },
          "& p": { m: 0, mb: 1 },
          "& ul, & ol": { pl: 2.5, m: 0, mb: 1 },
          "& h2": { fontSize: "1.1rem", fontWeight: 700, m: 0, mb: 1 },
          "& blockquote": {
            borderLeft: "3px solid",
            borderColor: "divider",
            pl: 1.5,
            m: 0,
            mb: 1,
            color: "text.secondary",
          },
          "& pre": {
            bgcolor: "grey.100",
            borderRadius: 1,
            p: 1,
            overflowX: "auto",
            fontFamily: "monospace",
            fontSize: "0.8rem",
          },
          "& a": { color: "primary.main" },
        }}
      />
    </Box>
  );
}

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "25px",
  },
};

const SEED: Column[] = [
  {
    id: "todo",
    name: "Todo",
    bg: "primary.light",
    tasks: [
      {
        id: "t1",
        title: "This is first task",
        date: "24 Jul",
        category: "Design",
        image: "/images/kanban/kanban-img-1.jpg",
      },
      {
        id: "t2",
        title: "lets do some task on pd",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipisicing elit, o eiusmod tempor incid.",
        date: "24 Jul",
        category: "Mobile",
      },
      {
        id: "t3",
        title: "Do some projects on React Native with Flutter",
        date: "24 Jul",
        category: "Mobile",
      },
    ],
  },
  {
    id: "progress",
    name: "Progress",
    bg: "#e7ecf0",
    tasks: [
      {
        id: "t4",
        title: "Design navigation changes",
        date: "24 Jul",
        category: "Mobile",
      },
      {
        id: "t5",
        title: "Battle with fire",
        date: "24 Jul",
        category: "Design",
        image: "/images/kanban/kanban-img-2.jpg",
      },
      {
        id: "t6",
        title: "First design concept",
        date: "24 Jul",
        category: "Mobile",
      },
    ],
  },
  {
    id: "pending",
    name: "Pending",
    bg: "#fff6ea",
    tasks: [
      {
        id: "t7",
        title: "Persona development",
        description:
          "Create user personas based on the research data to represent different user groups and their characteristics, gols, and behaviors..",
        date: "24 Jul",
        category: "UX Stage",
      },
      {
        id: "t8",
        title: "Redesign overview",
        date: "14 Jul",
        category: "Design",
        image: "/images/kanban/kanban-img-3.jpg",
      },
    ],
  },
  {
    id: "done",
    name: "Done",
    bg: "#dffff3",
    tasks: [
      {
        id: "t9",
        title: "Usability testing",
        date: "24 Jul",
        category: "Research",
        image: "/images/kanban/kanban-img-4.jpg",
      },
      {
        id: "t10",
        title: "Introduce new navigation",
        date: "24 Jul",
        category: "Data Science",
      },
      {
        id: "t11",
        title: "Branding visual identity",
        date: "04 Jul",
        category: "Branding",
      },
      {
        id: "t12",
        title: "Competitor research",
        description:
          "research competitors and identify weakness and strengths each of them. comparing their product features, quelity...",
        date: "14 Jul",
        category: "UX Stage",
      },
    ],
  },
];

function reorder<T>(list: T[], startIndex: number, endIndex: number): T[] {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
}

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <Typography
      component="label"
      htmlFor={htmlFor}
      variant="subtitle1"
      fontWeight={600}
      sx={{ display: "block", mb: 1 }}
    >
      {children}
    </Typography>
  );
}

function TaskDialog({
  open,
  mode,
  initial,
  onClose,
  onSubmit,
}: {
  open: boolean;
  mode: "add" | "edit";
  initial: TaskFormValues;
  onClose: () => void;
  onSubmit: (values: TaskFormValues) => void;
}) {
  const [values, setValues] = useState<TaskFormValues>(initial);

  useEffect(() => {
    if (open) setValues(initial);
  }, [open, initial]);

  const isAdd = mode === "add";
  const valid =
    values.title.trim().length > 0 &&
    htmlHasText(values.description) &&
    values.image.trim().length > 0 &&
    Boolean(values.category);

  return (
    <Dialog open={open} onClose={onClose} fullWidth slotProps={{ paper: { sx: { borderRadius: "18px" }, }, }} sx={{ maxWidth: "md" }}>
      <DialogTitle sx={{ fontWeight: 600, pb: 1 }}>
        {isAdd ? "Add Task" : "Edit Task"}
      </DialogTitle>
      <DialogContent sx={{ pt: "8px !important" }}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel htmlFor="task">Task Title *</FieldLabel>
            <CustomTextField
              id="task"
              fullWidth
              value={values.title}
              onChange={(e) =>
                setValues((v) => ({ ...v, title: e.target.value }))
              }
              sx={fieldSx}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel htmlFor="taskProperty">Task Property *</FieldLabel>
            <FormControl fullWidth>
              <Select
                id="taskProperty"
                displayEmpty
                value={values.category}
                onChange={(e) =>
                  setValues((v) => ({
                    ...v,
                    category: e.target.value as Category | "",
                  }))
                }
                sx={{ borderRadius: "25px" }}
                renderValue={(selected) => (selected ? String(selected) : "")}
              >
                {CATEGORIES.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid size={12}>
            <FieldLabel htmlFor="taskText">Text*</FieldLabel>
            {open ? (
              <RichTextEditor
                key={`${mode}-${initial.title}-${initial.image.slice(0, 24)}`}
                value={values.description}
                onChange={(description) =>
                  setValues((v) => ({ ...v, description }))
                }
              />
            ) : null}
          </Grid>

          <Grid size={12}>
            <FieldLabel htmlFor="taskImage">Image *</FieldLabel>
            <ImageUpload
              value={values.image}
              onChange={(image) => setValues((v) => ({ ...v, image }))}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1, justifyContent: "flex-end" }}>
        <Button
          onClick={onClose}
          variant="outlined"
          color="error"
          sx={{ borderRadius: "25px" }}
        >
          {isAdd ? "Cancel" : "Close"}
        </Button>
        <Button
          variant="contained"
          disabled={!valid}
          onClick={() => onSubmit(values)}
          sx={{ borderRadius: "25px" }}
        >
          {isAdd ? "Add Task" : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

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
        borderRadius: "13px",
        px: { xs: 2.5, sm: 3 },
        py: 2.5,
        mb: 3,
        boxShadow: (t) =>
          t.palette.mode === "dark"
            ? "0 2px 6px rgba(0,0,0,.35)"
            : "0 2px 6px rgba(37,83,185,.1)",
      }}
    >
      <Typography variant="h4" fontWeight={600}>
        Kanban app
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
          ml: { xs: "auto", sm: 0 },
          "& .MuiBreadcrumbs-ol": {
            alignItems: "center",
            justifyContent: "flex-end",
          },
          "& .MuiTypography-root": { fontSize: "0.875rem" },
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
        <Typography color="textPrimary">Kanban</Typography>
      </Breadcrumbs>
    </Box>
  );
}

function TaskCard({
  task,
  onEdit,
  onDelete,
  dragHandleProps,
}: {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
  dragHandleProps?: DraggableProvidedDragHandleProps | null;
}) {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);

  return (
    <Box
      {...dragHandleProps}
      sx={{
        bgcolor: "background.paper",
        borderRadius: "18px",
        boxShadow: "0 2px 6px rgba(37,83,185,.1)",
        overflow: "hidden",
        mb: 2,
        cursor: "grab",
        "&:active": { cursor: "grabbing" },
      }}
    >
      {task.image ? (
        <Box
          component="img"
          src={task.image}
          alt="Task Image"
          sx={{
            display: "block",
            width: "100%",
            height: 110,
            objectFit: "cover",
            pointerEvents: "none",
          }}
        />
      ) : null}

      <Box sx={{ p: 2 }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            fontWeight={600}
            sx={{ fontSize: "1rem", lineHeight: 1.4, flex: 1, minWidth: 0 }}
          >
            {task.title}
          </Typography>
          <IconButton
            size="small"
            aria-label="more"
            onClick={(e) => {
              e.stopPropagation();
              setAnchor(e.currentTarget);
            }}
            onMouseDown={(e) => e.stopPropagation()}
            sx={{ ml: "auto", flexShrink: 0, mt: -0.5, mr: -0.5 }}
          >
            <IconDotsVertical size={16} />
          </IconButton>
          <Menu
            anchorEl={anchor}
            open={Boolean(anchor)}
            onClose={() => setAnchor(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem
              onClick={() => {
                setAnchor(null);
                onEdit();
              }}
            >
              Edit
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAnchor(null);
                onDelete();
              }}
            >
              Delete
            </MenuItem>
          </Menu>
        </Stack>

        {task.description && htmlHasText(task.description) ? (
          <Box
            className="kanban-task-text"
            sx={{
              mt: 1,
              color: "text.secondary",
              fontSize: "0.875rem",
              lineHeight: 1.5,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              "& p": { m: 0 },
              "& ul, & ol": { m: 0, pl: 2 },
              "& a": { color: "primary.main" },
            }}
            dangerouslySetInnerHTML={{ __html: task.description }}
          />
        ) : null}

        <Stack direction="row" sx={{ mt: 2, alignItems: "center", justifyContent: "space-between" }}>
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <IconCalendar size={16} style={{ opacity: 0.55 }} />
            <Typography variant="body2" color="textSecondary">
              {task.date}
            </Typography>
          </Stack>
          <Chip
            size="small"
            label={task.category}
            sx={{
              height: 24,
              fontWeight: 600,
              fontSize: "0.75rem",
              bgcolor: CATEGORY_COLOR[task.category],
              color: "#fff",
              ml: "auto",
              "& .MuiChip-label": { px: 1 },
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
}

function ColumnView({
  column,
  index,
  onOpenAdd,
  onEditTask,
  onDeleteTask,
  onDeleteColumn,
}: {
  column: Column;
  index: number;
  onOpenAdd: () => void;
  onEditTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onDeleteColumn: () => void;
}) {
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);

  return (
    <Draggable draggableId={`column-${column.id}`} index={index}>
      {(colProvided) => (
        <Box
          ref={colProvided.innerRef}
          {...colProvided.draggableProps}
          sx={{
            minWidth: 265,
            maxWidth: 265,
            flex: "0 0 265px",
            bgcolor: column.bg,
            borderRadius: "18px",
            px: 3,
            py: 2,
            alignSelf: "flex-start",
          }}
        >
          <Stack direction="row" {...colProvided.dragHandleProps} sx={{ mb: 2, alignItems: "center", justifyContent: "space-between" }}>
            <Typography
              variant="h6"
              fontWeight={600}
              sx={{ flex: 1, minWidth: 0 }}
            >
              {column.name}
            </Typography>
            <Stack direction="row" spacing={0.25} sx={{ ml: "auto", flexShrink: 0, alignItems: "center" }}>
              {column.id === "todo" ? (
                <IconButton
                  size="small"
                  aria-label="add task"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenAdd();
                  }}
                  onMouseDown={(e) => e.stopPropagation()}
                >
                  <IconPlus size={16} />
                </IconButton>
              ) : null}
              <IconButton
                size="small"
                aria-label="column menu"
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuAnchor(e.currentTarget);
                }}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <IconDotsVertical size={16} />
              </IconButton>
              <Menu
                anchorEl={menuAnchor}
                open={Boolean(menuAnchor)}
                onClose={() => setMenuAnchor(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
              >
                <MenuItem
                  onClick={() => {
                    setMenuAnchor(null);
                    onOpenAdd();
                  }}
                >
                  Add Task
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setMenuAnchor(null);
                    onDeleteColumn();
                  }}
                >
                  Delete List
                </MenuItem>
              </Menu>
            </Stack>
          </Stack>

          <Droppable droppableId={column.id} type="TASK">
            {(provided, snapshot) => (
              <Box
                ref={provided.innerRef}
                {...provided.droppableProps}
                sx={{
                  minHeight: 40,
                  borderRadius: "12px",
                  transition: "background-color .15s ease",
                  bgcolor: snapshot.isDraggingOver
                    ? "rgba(0,0,0,0.04)"
                    : "transparent",
                }}
              >
                {column.tasks.map((task, taskIndex) => (
                  <Draggable
                    key={task.id}
                    draggableId={task.id}
                    index={taskIndex}
                  >
                    {(dragProvided, dragSnapshot) => (
                      <Box
                        ref={dragProvided.innerRef}
                        {...dragProvided.draggableProps}
                        sx={{
                          opacity: dragSnapshot.isDragging ? 0.92 : 1,
                        }}
                      >
                        <TaskCard
                          task={task}
                          onEdit={() => onEditTask(task.id)}
                          onDelete={() => onDeleteTask(task.id)}
                          dragHandleProps={
                            dragProvided.dragHandleProps ?? undefined
                          }
                        />
                      </Box>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </Box>
            )}
          </Droppable>
        </Box>
      )}
    </Draggable>
  );
}

export default function KanbanApp() {
  const [columns, setColumns] = useState<Column[]>(SEED);
  const [addingList, setAddingList] = useState(false);
  const [listName, setListName] = useState("");
  const [enabled, setEnabled] = useState(false);
  const [dialog, setDialog] = useState<TaskDialogState>(null);

  useEffect(() => {
    setEnabled(true);
  }, []);

  const boardColors = useMemo(
    () => ["primary.light", "#e7ecf0", "#fff6ea", "#dffff3"],
    [],
  );

  const dialogInitial = useMemo<TaskFormValues>(() => {
    if (!dialog) return EMPTY_FORM;
    if (dialog.mode === "add") return EMPTY_FORM;
    const col = columns.find((c) => c.id === dialog.columnId);
    const task = col?.tasks.find((t) => t.id === dialog.taskId);
    if (!task) return EMPTY_FORM;
    return {
      title: task.title,
      description: task.description ?? "",
      image: task.image ?? "",
      category: task.category,
    };
  }, [dialog, columns]);

  const addList = () => {
    const name = listName.trim();
    if (!name) return;
    setColumns((prev) => [
      ...prev,
      {
        id: `col-${Date.now()}`,
        name,
        bg: boardColors[prev.length % boardColors.length],
        tasks: [],
      },
    ]);
    setListName("");
    setAddingList(false);
  };

  const handleTaskSubmit = (values: TaskFormValues) => {
    if (!dialog || !values.category) return;
    const category = values.category;
    const title = values.title.trim();
    const description = values.description.trim();
    const image = values.image.trim();

    if (dialog.mode === "add") {
      setColumns((prev) =>
        prev.map((c) =>
          c.id === dialog.columnId
            ? {
                ...c,
                tasks: [
                  ...c.tasks,
                  {
                    id: `t-${Date.now()}`,
                    title,
                    description: description || undefined,
                    date: "24 Jul",
                    category,
                    image: image || undefined,
                  },
                ],
              }
            : c,
        ),
      );
    } else {
      setColumns((prev) =>
        prev.map((c) =>
          c.id === dialog.columnId
            ? {
                ...c,
                tasks: c.tasks.map((t) =>
                  t.id === dialog.taskId
                    ? {
                        ...t,
                        title,
                        description: description || undefined,
                        category,
                        image: image || undefined,
                      }
                    : t,
                ),
              }
            : c,
        ),
      );
    }
    setDialog(null);
  };

  const onDragEnd = (result: DropResult) => {
    const { destination, source, type } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    if (type === "COLUMN") {
      setColumns((prev) => reorder(prev, source.index, destination.index));
      return;
    }

    setColumns((prev) => {
      const next = prev.map((c) => ({ ...c, tasks: [...c.tasks] }));
      const sourceCol = next.find((c) => c.id === source.droppableId);
      const destCol = next.find((c) => c.id === destination.droppableId);
      if (!sourceCol || !destCol) return prev;

      const [moved] = sourceCol.tasks.splice(source.index, 1);
      destCol.tasks.splice(destination.index, 0, moved);
      return next;
    });
  };

  return (
    <Box>
      <PageHeader />

      <BlankCard>
        <Box sx={{ p: { xs: 2.5, sm: 3.75 } }}>
          <Stack direction="row" spacing={2} sx={{ mb: 4, width: "100%", justifyContent: "space-between", alignItems: "center" }}>
            <Typography
              variant="h5"
              fontWeight={600}
              sx={{ flex: 1, minWidth: 0 }}
            >
              Improving Work Processes
            </Typography>
            {addingList ? (
              <Stack direction="row" spacing={1} sx={{ ml: "auto", flexShrink: 0, alignItems: "center", justifyContent: "flex-end" }}>
                <TextField
                  size="small"
                  autoFocus
                  placeholder="List name"
                  value={listName}
                  onChange={(e) => setListName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addList();
                    if (e.key === "Escape") {
                      setAddingList(false);
                      setListName("");
                    }
                  }}
                />
                <Button
                  onClick={() => {
                    setAddingList(false);
                    setListName("");
                  }}
                >
                  Cancel
                </Button>
                <Button variant="contained" onClick={addList}>
                  Add
                </Button>
              </Stack>
            ) : (
              <Button
                variant="contained"
                onClick={() => setAddingList(true)}
                sx={{
                  borderRadius: "25px",
                  ml: "auto",
                  flexShrink: 0,
                }}
              >
                Add List
              </Button>
            )}
          </Stack>

          {enabled ? (
            <DragDropContext onDragEnd={onDragEnd}>
              <Droppable
                droppableId="board"
                type="COLUMN"
                direction="horizontal"
              >
                {(provided) => (
                  <Box
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    sx={{
                      display: "flex",
                      gap: 3,
                      overflowX: "auto",
                      pb: 1,
                      alignItems: "flex-start",
                    }}
                  >
                    {columns.map((column, index) => (
                      <ColumnView
                        key={column.id}
                        column={column}
                        index={index}
                        onOpenAdd={() =>
                          setDialog({ mode: "add", columnId: column.id })
                        }
                        onEditTask={(taskId) =>
                          setDialog({
                            mode: "edit",
                            columnId: column.id,
                            taskId,
                          })
                        }
                        onDeleteTask={(taskId) =>
                          setColumns((prev) =>
                            prev.map((c) =>
                              c.id === column.id
                                ? {
                                    ...c,
                                    tasks: c.tasks.filter(
                                      (t) => t.id !== taskId,
                                    ),
                                  }
                                : c,
                            ),
                          )
                        }
                        onDeleteColumn={() =>
                          setColumns((prev) =>
                            prev.filter((c) => c.id !== column.id),
                          )
                        }
                      />
                    ))}
                    {provided.placeholder}
                  </Box>
                )}
              </Droppable>
            </DragDropContext>
          ) : (
            <Box
              sx={{
                display: "flex",
                gap: 3,
                overflowX: "auto",
                pb: 1,
                alignItems: "flex-start",
              }}
            >
              {columns.map((column) => (
                <Box
                  key={column.id}
                  sx={{
                    minWidth: 265,
                    maxWidth: 265,
                    flex: "0 0 265px",
                    bgcolor: column.bg,
                    borderRadius: "18px",
                    px: 3,
                    py: 2,
                  }}
                >
                  <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
                    {column.name}
                  </Typography>
                  {column.tasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={() => undefined}
                      onDelete={() => undefined}
                    />
                  ))}
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </BlankCard>

      <TaskDialog
        open={Boolean(dialog)}
        mode={dialog?.mode ?? "add"}
        initial={dialogInitial}
        onClose={() => setDialog(null)}
        onSubmit={handleTaskSubmit}
      />
    </Box>
  );
}
