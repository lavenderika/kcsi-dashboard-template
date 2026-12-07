"use client";

import { useEffect, useRef, useState } from "react";
import {
  Box,
  Drawer,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { IconPlus, IconRefresh, IconTrash, IconUpload, IconX } from "@tabler/icons-react";
import {
  DEFAULT_REGISTER_HERO_IMAGES,
  fileToLogoDataUrl,
  fileToRegisterHeroDataUrl,
  useBranding,
} from "@/app/context/BrandingContext";
import { useColorMode } from "@/app/context/ColorModeContext";
import { useLocale } from "@/app/context/LocaleContext";
import { DEFAULT_ACCENT_HEX, normalizeHex } from "@/utils/theme/accents";
import AppLogo from "./AppLogo";

type BrandingSettingsProps = {
  open: boolean;
  onClose: () => void;
};

export default function BrandingSettings({ open, onClose }: BrandingSettingsProps) {
  const {
    hasCustomLogo,
    setCustomLogo,
    resetLogo,
    registerHeroImages,
    hasCustomRegisterHeroes,
    addRegisterHero,
    removeRegisterHero,
    resetRegisterHeroes,
  } = useBranding();
  const { accentMain, setAccentMain, resetAccent } = useColorMode();
  const { t } = useLocale();
  const inputRef = useRef<HTMLInputElement>(null);
  const registerInputRef = useRef<HTMLInputElement>(null);
  const accentCommitRef = useRef<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [hexDraft, setHexDraft] = useState(accentMain);
  // Local preview so dragging native color picker doesn't remount via theme rebuild
  const [pickerColor, setPickerColor] = useState(accentMain);

  useEffect(() => {
    setHexDraft(accentMain);
    setPickerColor(accentMain);
  }, [accentMain]);

  useEffect(() => {
    return () => {
      if (accentCommitRef.current) window.clearTimeout(accentCommitRef.current);
    };
  }, []);

  const onPick = async (file: File | null | undefined) => {
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      const dataUrl = await fileToLogoDataUrl(file);
      setCustomLogo(dataUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : t("settings.uploadFailed"));
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const onPickRegister = async (file: File | null | undefined) => {
    if (!file) return;
    setError(null);
    setBusy(true);
    try {
      if (hasCustomRegisterHeroes && registerHeroImages.length >= 6) {
        throw new Error("Maksimal 6 gambar register.");
      }
      const dataUrl = await fileToRegisterHeroDataUrl(file);
      addRegisterHero(dataUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : t("settings.uploadFailed"));
    } finally {
      setBusy(false);
      if (registerInputRef.current) registerInputRef.current.value = "";
    }
  };

  const commitAccent = (value: string) => {
    const next = normalizeHex(value);
    if (!next) {
      setHexDraft(accentMain);
      setPickerColor(accentMain);
      return;
    }
    setHexDraft(next);
    setPickerColor(next);
    setAccentMain(next);
  };

  const applyHex = (value: string) => {
    commitAccent(value);
  };

  /** Update swatch/hex live; debounce theme write so the OS picker stays usable */
  const onPickerDrag = (value: string) => {
    setPickerColor(value);
    setHexDraft(value);
    if (accentCommitRef.current) window.clearTimeout(accentCommitRef.current);
    accentCommitRef.current = window.setTimeout(() => {
      const next = normalizeHex(value);
      if (next) setAccentMain(next);
    }, 160);
  };

  const previewImages = hasCustomRegisterHeroes
    ? registerHeroImages
    : DEFAULT_REGISTER_HERO_IMAGES;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      // Keep native color picker usable while the modal focus trap is active
      disableEnforceFocus
      slotProps={{
        paper: {
          sx: {
            width: { xs: "min(100vw - 16px, 320px)", sm: 340 },
            m: 1,
            height: "calc(100% - 16px)",
            borderRadius: "13px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          },
        },
      }}
    >
      <Box
        sx={{
          px: 2,
          py: 1.75,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid",
          borderColor: "divider",
          flexShrink: 0,
        }}
      >
        <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>
          {t("settings.title")}
        </Typography>
        <IconButton aria-label={t("common.close")} onClick={onClose} size="small">
          <IconX size={18} />
        </IconButton>
      </Box>

      <Box sx={{ p: 2, overflowY: "auto", flex: 1 }}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "0.75rem",
            color: "text.secondary",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            mb: 1.25,
          }}
        >
          {t("settings.logo")}
        </Typography>

        <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", mb: 2.5 }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: "12px",
              bgcolor: "primary.light",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              overflow: "hidden",
              px: 0.5,
            }}
          >
            <AppLogo variant="icon" height={44} href={false} />
          </Box>
          <Stack direction="row" spacing={0.75}>
            <Tooltip title={t("settings.upload")}>
              <IconButton
                color="primary"
                disabled={busy}
                onClick={() => inputRef.current?.click()}
                sx={{
                  bgcolor: "primary.main",
                  color: "#fff",
                  borderRadius: "10px",
                  "&:hover": { bgcolor: "primary.dark" },
                  "&.Mui-disabled": { bgcolor: "action.disabledBackground" },
                }}
              >
                <IconUpload size={18} />
              </IconButton>
            </Tooltip>
            <Tooltip title={t("settings.reset")}>
              <span>
                <IconButton
                  disabled={!hasCustomLogo || busy}
                  onClick={() => {
                    setError(null);
                    resetLogo();
                  }}
                  sx={{ borderRadius: "10px", border: "1px solid", borderColor: "divider" }}
                >
                  <IconRefresh size={18} />
                </IconButton>
              </span>
            </Tooltip>
          </Stack>
        </Stack>

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
          hidden
          onChange={(e) => onPick(e.target.files?.[0])}
        />

        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "0.75rem",
            color: "text.secondary",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            mb: 0.5,
          }}
        >
          {t("settings.registerImages")}
        </Typography>
        <Typography sx={{ fontSize: "0.75rem", color: "text.secondary", mb: 1.25 }}>
          {t("settings.registerImagesHint")}
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            mb: 1.25,
          }}
        >
          {previewImages.map((src, index) => (
            <Box
              key={`${src.slice(0, 32)}-${index}`}
              sx={{
                position: "relative",
                aspectRatio: "4 / 5",
                borderRadius: "10px",
                overflow: "hidden",
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "action.hover",
              }}
            >
              <Box
                component="img"
                src={src}
                alt=""
                sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              {hasCustomRegisterHeroes ? (
                <Tooltip title={t("settings.remove")}>
                  <IconButton
                    size="small"
                    disabled={busy}
                    onClick={() => {
                      setError(null);
                      removeRegisterHero(index);
                    }}
                    sx={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      width: 26,
                      height: 26,
                      bgcolor: "rgba(0,0,0,0.55)",
                      color: "#fff",
                      "&:hover": { bgcolor: "rgba(0,0,0,0.75)" },
                    }}
                  >
                    <IconTrash size={14} />
                  </IconButton>
                </Tooltip>
              ) : null}
            </Box>
          ))}

          <Box
            component="button"
            type="button"
            disabled={busy || (hasCustomRegisterHeroes && registerHeroImages.length >= 6)}
            onClick={() => registerInputRef.current?.click()}
            sx={{
              aspectRatio: "4 / 5",
              borderRadius: "10px",
              border: "1px dashed",
              borderColor: "divider",
              bgcolor: "transparent",
              color: "text.secondary",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 0,
              "&:hover": { borderColor: "primary.main", color: "primary.main" },
              "&:disabled": { opacity: 0.45, cursor: "not-allowed" },
            }}
          >
            <IconPlus size={20} />
          </Box>
        </Box>

        <Stack direction="row" spacing={0.75} sx={{ mb: 2.5 }}>
          <Tooltip title={t("settings.upload")}>
            <IconButton
              color="primary"
              disabled={busy || (hasCustomRegisterHeroes && registerHeroImages.length >= 6)}
              onClick={() => registerInputRef.current?.click()}
              sx={{
                bgcolor: "primary.main",
                color: "#fff",
                borderRadius: "10px",
                "&:hover": { bgcolor: "primary.dark" },
                "&.Mui-disabled": { bgcolor: "action.disabledBackground" },
              }}
            >
              <IconUpload size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title={t("settings.reset")}>
            <span>
              <IconButton
                disabled={!hasCustomRegisterHeroes || busy}
                onClick={() => {
                  setError(null);
                  resetRegisterHeroes();
                }}
                sx={{ borderRadius: "10px", border: "1px solid", borderColor: "divider" }}
              >
                <IconRefresh size={18} />
              </IconButton>
            </span>
          </Tooltip>
        </Stack>

        <input
          ref={registerInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          hidden
          onChange={(e) => onPickRegister(e.target.files?.[0])}
        />

        {error ? (
          <Typography color="error" variant="caption" sx={{ display: "block", mb: 2 }}>
            {error}
          </Typography>
        ) : null}

        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "0.75rem",
            color: "text.secondary",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            mb: 1.25,
          }}
        >
          {t("settings.palette")}
        </Typography>

        <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
          <Box
            component="label"
            sx={{
              width: 48,
              height: 48,
              borderRadius: "12px",
              border: "1px solid",
              borderColor: "divider",
              bgcolor: pickerColor,
              cursor: "pointer",
              flexShrink: 0,
              overflow: "hidden",
              position: "relative",
              boxShadow: "inset 0 0 0 1px rgba(0,0,0,.06)",
            }}
          >
            <Box
              component="input"
              type="color"
              value={pickerColor}
              onInput={(e: React.FormEvent<HTMLInputElement>) => {
                onPickerDrag(e.currentTarget.value);
              }}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                onPickerDrag(e.target.value);
              }}
              onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
                if (accentCommitRef.current) {
                  window.clearTimeout(accentCommitRef.current);
                  accentCommitRef.current = null;
                }
                commitAccent(e.currentTarget.value);
              }}
              aria-label={t("settings.palette")}
              sx={{
                position: "absolute",
                inset: "-25%",
                width: "150%",
                height: "150%",
                opacity: 0,
                cursor: "pointer",
                border: 0,
                p: 0,
              }}
            />
          </Box>

          <TextField
            size="small"
            value={hexDraft}
            onChange={(e) => setHexDraft(e.target.value)}
            onBlur={() => applyHex(hexDraft)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                applyHex(hexDraft);
              }
            }}
            placeholder={DEFAULT_ACCENT_HEX}
            sx={{
              flex: 1,
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: "0.875rem",
              },
            }}
          />

          <Tooltip title={t("settings.reset")}>
            <IconButton
              onClick={() => {
                if (accentCommitRef.current) {
                  window.clearTimeout(accentCommitRef.current);
                  accentCommitRef.current = null;
                }
                resetAccent();
                setHexDraft(DEFAULT_ACCENT_HEX);
                setPickerColor(DEFAULT_ACCENT_HEX);
              }}
              sx={{ borderRadius: "10px", border: "1px solid", borderColor: "divider" }}
            >
              <IconRefresh size={18} />
            </IconButton>
          </Tooltip>
        </Stack>
      </Box>
    </Drawer>
  );
}
