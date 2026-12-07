"use client";

import { useState } from "react";
import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";
import { LocaleCode, useLocale } from "@/app/context/LocaleContext";

const languages: { code: LocaleCode; flag: string; labelKey: string }[] = [
  { code: "en", labelKey: "lang.en", flag: "/images/flag/icon-flag-en.svg" },
  { code: "id", labelKey: "lang.id", flag: "/images/flag/icon-flag-id.svg" },
];

const Language = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { locale, setLocale, t } = useLocale();
  const current = languages.find((l) => l.code === locale) ?? languages[0];

  return (
    <>
      <IconButton
        color="inherit"
        aria-label={t("common.language")}
        title={t("common.language")}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          width: 40,
          height: 40,
          color: "text.secondary",
        }}
      >
        <Box
          component="img"
          src={current.flag}
          alt={t(current.labelKey)}
          sx={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            objectFit: "cover",
            border: "1px solid",
            borderColor: "divider",
          }}
        />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        slotProps={{
          paper: {
            sx: {
              mt: 1.5,
              minWidth: 180,
              borderRadius: "13px",
              boxShadow: "0 2px 6px rgba(37,83,185,.1)",
            },
          },
        }}
      >
        {languages.map((lang) => (
          <MenuItem
            key={lang.code}
            selected={lang.code === locale}
            onClick={() => {
              setLocale(lang.code);
              setAnchorEl(null);
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <Box
                component="img"
                src={lang.flag}
                alt=""
                sx={{ width: 20, height: 20, borderRadius: "50%" }}
              />
              <Typography variant="subtitle2">{t(lang.labelKey)}</Typography>
            </Stack>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default Language;
