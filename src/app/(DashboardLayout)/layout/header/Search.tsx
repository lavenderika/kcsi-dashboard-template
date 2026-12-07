"use client";

import { useState } from "react";
import {
  Box,
  Button,
  InputAdornment,
  Menu,
  TextField,
} from "@mui/material";
import { IconSearch } from "@tabler/icons-react";
import { useLocale } from "@/app/context/LocaleContext";

const Search = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { t } = useLocale();

  return (
    <>
      <Button
        color="inherit"
        variant="outlined"
        aria-label={t("common.search")}
        aria-controls={anchorEl ? "search-menu" : undefined}
        aria-haspopup="true"
        onClick={(e) => setAnchorEl(e.currentTarget)}
        startIcon={<IconSearch size={18} stroke={1.5} />}
        sx={{
          borderRadius: "25px",
          borderColor: "#e5eaef",
          color: "text.secondary",
          px: "21px",
          py: 0.75,
          textTransform: "none",
          fontSize: 15,
          fontWeight: 400,
          minHeight: 40,
          whiteSpace: "nowrap",
          bgcolor: "transparent",
          "&:hover": {
            borderColor: "#DFE5EF",
            bgcolor: "action.hover",
          },
        }}
      >
        {t("common.search")}
      </Button>
      <Menu
        id="search-menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
        transformOrigin={{ horizontal: "left", vertical: "top" }}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              width: 320,
              p: 1.5,
              borderRadius: "13px",
              boxShadow: "0 2px 6px rgba(37,83,185,.1)",
            },
          },
        }}
      >
        <Box sx={{ px: 0.5 }}>
          <TextField
            autoFocus
            fullWidth
            size="small"
            placeholder={`${t("common.search")}...`}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IconSearch size={18} stroke={1.5} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
      </Menu>
    </>
  );
};

export default Search;
