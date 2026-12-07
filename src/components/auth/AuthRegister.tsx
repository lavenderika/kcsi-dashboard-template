"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  IconButton,
  InputAdornment,
} from "@mui/material";
import Link from "next/link";
import { IconEye, IconEyeOff, IconLogin2 } from "@tabler/icons-react";
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";
import { useLocale } from "@/app/context/LocaleContext";
import { useColorMode } from "@/app/context/ColorModeContext";
import { mixHex } from "@/utils/theme/accents";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px !important",
    bgcolor: "#fff",
    "& fieldset": { borderColor: "#E2E6EE", borderRadius: "12px" },
    "&:hover fieldset": { borderColor: "#C9D0DB" },
    "&.Mui-focused fieldset": {
      borderColor: "var(--kcsi-primary, #7B68EE)",
      borderWidth: "1.5px",
    },
  },
  "& .MuiInputBase-input": {
    py: 1.45,
    px: 1.75,
    fontSize: "0.95rem",
  },
};

const AuthRegister = () => {
  const { t } = useLocale();
  const { accentMain } = useColorMode();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const btnEnd = mixHex(accentMain, "#ff4ecd", 0.55);

  return (
    <Box sx={{ width: "100%", maxWidth: 420 }}>
      <Typography
        sx={{
          fontWeight: 800,
          mb: 3,
          color: "#1B1F2A",
          fontSize: { xs: "1.75rem", sm: "2rem" },
          letterSpacing: "-0.03em",
          lineHeight: 1.15,
        }}
      >
        {t("auth.registerTitle")}
      </Typography>

      <Stack spacing={2}>
        <CustomTextField
          id="name"
          variant="outlined"
          fullWidth
          placeholder={t("auth.name")}
          sx={fieldSx}
        />
        <CustomTextField
          id="email"
          type="email"
          variant="outlined"
          fullWidth
          placeholder={t("auth.emailAddress")}
          sx={fieldSx}
        />
        <CustomTextField
          id="password"
          type={showPassword ? "text" : "password"}
          variant="outlined"
          fullWidth
          placeholder={t("auth.password")}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password"
                    onClick={() => setShowPassword((v) => !v)}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? (
                      <IconEye size={18} color="#9aa5b5" />
                    ) : (
                      <IconEyeOff size={18} color="#9aa5b5" />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          sx={fieldSx}
        />
        <CustomTextField
          id="confirm-password"
          type={showConfirm ? "text" : "password"}
          variant="outlined"
          fullWidth
          placeholder={t("auth.confirmPassword")}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle confirm password"
                    onClick={() => setShowConfirm((v) => !v)}
                    edge="end"
                    size="small"
                  >
                    {showConfirm ? (
                      <IconEye size={18} color="#9aa5b5" />
                    ) : (
                      <IconEyeOff size={18} color="#9aa5b5" />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          sx={fieldSx}
        />

        <Button
          component={Link}
          href="/"
          fullWidth
          size="large"
          startIcon={<IconLogin2 size={20} />}
          sx={{
            mt: 1,
            py: 1.45,
            borderRadius: "999px !important",
            textTransform: "none",
            fontWeight: 700,
            fontSize: "1rem",
            color: "#fff",
            boxShadow: "none",
            background: `linear-gradient(90deg, ${accentMain} 0%, ${btnEnd} 100%)`,
            "&:hover": {
              boxShadow: "none",
              filter: "brightness(0.96)",
              background: `linear-gradient(90deg, ${accentMain} 0%, ${btnEnd} 100%)`,
            },
          }}
        >
          {t("auth.signUp")}
        </Button>
      </Stack>
    </Box>
  );
};

export default AuthRegister;
