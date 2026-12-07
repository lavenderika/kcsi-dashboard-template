"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import {
  Box,
  Divider,
  IconButton,
  MenuItem,
  Select,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  IconBold,
  IconItalic,
  IconStrikethrough,
  IconList,
  IconListNumbers,
  IconBlockquote,
  IconCode,
  IconMinus,
  IconArrowBackUp,
  IconArrowForwardUp,
  IconClearFormatting,
} from "@tabler/icons-react";
import { KcsiChildCard, KcsiPageHeader } from "./KcsiChrome";

type BlockType = "p" | "h1" | "h2" | "h3";

function ToolbarButton({
  title,
  onClick,
  children,
}: {
  title: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Tooltip title={title}>
      <IconButton
        size="small"
        onClick={onClick}
        sx={{
          color: "text.secondary",
          borderRadius: 1,
          width: 34,
          height: 34,
          "&:hover": { bgcolor: "action.hover", color: "text.primary" },
        }}
      >
        {children}
      </IconButton>
    </Tooltip>
  );
}

export default function TiptapEditorApp() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [blockType, setBlockType] = useState<BlockType>("p");
  const [isEmpty, setIsEmpty] = useState(true);

  const focusEditor = () => {
    editorRef.current?.focus();
  };

  const runCommand = useCallback((command: string, value?: string) => {
    focusEditor();
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setIsEmpty(editorRef.current.innerText.trim().length === 0);
    }
  }, []);

  const applyBlock = (type: BlockType) => {
    setBlockType(type);
    focusEditor();
    if (type === "p") {
      document.execCommand("formatBlock", false, "p");
    } else {
      document.execCommand("formatBlock", false, type);
    }
  };

  const handleInput = () => {
    if (!editorRef.current) return;
    setIsEmpty(editorRef.current.innerText.trim().length === 0);
  };

  return (
    <Box>
      <KcsiPageHeader title="Tiptap Editor" />
      <KcsiChildCard title="Tiptap Editor">
        <Box
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <Stack
            direction="row"
            spacing={0.25}
            sx={{
              alignItems: "center",
              flexWrap: "wrap",
              px: 1,
              py: 0.75,
              bgcolor: "#f0f5f9",
              borderBottom: "1px solid",
              borderColor: "divider",
              gap: 0.25,
            }}
          >
            <Select
              size="small"
              value={blockType}
              onChange={(e) => applyBlock(e.target.value as BlockType)}
              sx={{
                minWidth: 120,
                bgcolor: "transparent",
                fontSize: "0.875rem",
                "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                "& .MuiSelect-select": { py: 0.75, pr: 3 },
              }}
            >
              <MenuItem value="p">Paragraph</MenuItem>
              <MenuItem value="h1">Heading 1</MenuItem>
              <MenuItem value="h2">Heading 2</MenuItem>
              <MenuItem value="h3">Heading 3</MenuItem>
            </Select>

            <Divider orientation="vertical" flexItem sx={{ mx: 0.5, my: 0.75 }} />

            <ToolbarButton title="Bold" onClick={() => runCommand("bold")}>
              <IconBold size={18} />
            </ToolbarButton>
            <ToolbarButton title="Italic" onClick={() => runCommand("italic")}>
              <IconItalic size={18} />
            </ToolbarButton>
            <ToolbarButton
              title="Strikethrough"
              onClick={() => runCommand("strikeThrough")}
            >
              <IconStrikethrough size={18} />
            </ToolbarButton>
            <ToolbarButton
              title="Bullet list"
              onClick={() => runCommand("insertUnorderedList")}
            >
              <IconList size={18} />
            </ToolbarButton>
            <ToolbarButton
              title="Numbered list"
              onClick={() => runCommand("insertOrderedList")}
            >
              <IconListNumbers size={18} />
            </ToolbarButton>
            <ToolbarButton
              title="Blockquote"
              onClick={() => runCommand("formatBlock", "blockquote")}
            >
              <IconBlockquote size={18} />
            </ToolbarButton>
            <ToolbarButton title="Code" onClick={() => runCommand("formatBlock", "pre")}>
              <IconCode size={18} />
            </ToolbarButton>
            <ToolbarButton
              title="Horizontal rule"
              onClick={() => runCommand("insertHorizontalRule")}
            >
              <IconMinus size={18} />
            </ToolbarButton>
            <ToolbarButton title="Undo" onClick={() => runCommand("undo")}>
              <IconArrowBackUp size={18} />
            </ToolbarButton>
            <ToolbarButton title="Redo" onClick={() => runCommand("redo")}>
              <IconArrowForwardUp size={18} />
            </ToolbarButton>
            <ToolbarButton
              title="Clear formatting"
              onClick={() => runCommand("removeFormat")}
            >
              <IconClearFormatting size={18} />
            </ToolbarButton>
          </Stack>

          <Box sx={{ position: "relative", minHeight: 220 }}>
            {isEmpty ? (
              <Typography
                sx={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  color: "text.disabled",
                  pointerEvents: "none",
                  fontSize: "0.95rem",
                }}
              >
                Type here...
              </Typography>
            ) : null}
            <Box
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleInput}
              sx={{
                outline: "none",
                minHeight: 220,
                p: 2,
                fontSize: "0.95rem",
                lineHeight: 1.6,
                "& blockquote": {
                  borderLeft: "3px solid",
                  borderColor: "divider",
                  pl: 2,
                  ml: 0,
                  color: "text.secondary",
                },
                "& pre": {
                  bgcolor: "grey.100",
                  p: 1.5,
                  borderRadius: 1,
                  overflow: "auto",
                  fontFamily: "monospace",
                },
              }}
            />
          </Box>
        </Box>
      </KcsiChildCard>
    </Box>
  );
}
