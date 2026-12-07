"use client";

import React, { useState } from "react";
import {
  Avatar,
  Box,
  Typography,
  Button,
  Stack,
  IconButton,
  InputAdornment,
  Divider,
} from "@mui/material";
import Link from "next/link";
import {
  IconEye,
  IconEyeOff,
  IconBrandGoogle,
  IconMail,
  IconLock,
} from "@tabler/icons-react";
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";
import { useLocale } from "@/app/context/LocaleContext";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    bgcolor: "#fff",
    "& fieldset": { borderColor: "#D6DBE3" },
    "&:hover fieldset": { borderColor: "#B8C0CC" },
    "&.Mui-focused fieldset": {
      borderColor: "var(--kcsi-primary, #7B68EE)",
      borderWidth: "1.5px",
    },
  },
  "& .MuiInputBase-input": {
    py: 1.45,
    px: 0.5,
    fontSize: "0.95rem",
  },
};

const AuthLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useLocale();

  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        sx={{
          fontWeight: 800,
          mb: 2.75,
          color: "#1B1F2A",
          fontSize: { xs: "1.65rem", sm: "1.85rem" },
          letterSpacing: "-0.03em",
          lineHeight: 1.15,
          textAlign: "center",
        }}
      >
        {t("auth.welcomeBack")}
      </Typography>

      <Button
        fullWidth
        variant="outlined"
        sx={{
          py: 1.15,
          px: 1.5,
          borderRadius: "10px",
          borderColor: "#D6DBE3",
          color: "#1B1F2A",
          textTransform: "none",
          fontWeight: 600,
          bgcolor: "#fff",
          justifyContent: "flex-start",
          gap: 1.25,
          "&:hover": {
            borderColor: "#B8C0CC",
            bgcolor: "#FAFBFC",
          },
        }}
      >
        <Box
          sx={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            bgcolor: "#fff",
            border: "1px solid #E8ECF1",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          <IconBrandGoogle size={16} />
        </Box>
        <Avatar
          src="/images/profile/user-1.png"
          alt="Admin"
          sx={{ width: 28, height: 28 }}
        />
        <Box sx={{ textAlign: "left", minWidth: 0, lineHeight: 1.2 }}>
          <Typography sx={{ fontSize: "0.9rem", fontWeight: 700, color: "#1B1F2A" }}>
            {t("auth.continueAs")}
          </Typography>
          <Typography
            sx={{
              fontSize: "0.72rem",
              color: "#7A8494",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            admin@kcsi.local
          </Typography>
        </Box>
      </Button>

      <Divider
        sx={{
          my: 2.25,
          "&::before, &::after": { borderColor: "#E6EAF0" },
          color: "#9AA5B5",
          fontSize: "0.78rem",
          fontWeight: 700,
          letterSpacing: "0.04em",
        }}
      >
        {t("auth.or")}
      </Divider>

      <Stack spacing={1.75}>
        <Box>
          <Typography
            component="label"
            htmlFor="email"
            sx={{
              fontWeight: 600,
              mb: 0.75,
              display: "block",
              color: "#3A4553",
              fontSize: "0.82rem",
            }}
          >
            {t("auth.workEmail")}
          </Typography>
          <CustomTextField
            id="email"
            type="email"
            variant="outlined"
            fullWidth
            placeholder="admin@kcsi.local"
            defaultValue="admin@kcsi.local"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IconMail size={18} color="#9AA5B5" />
                  </InputAdornment>
                ),
              },
            }}
            sx={fieldSx}
          />
        </Box>

        <Box>
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              mb: 0.75,
            }}
          >
            <Typography
              component="label"
              htmlFor="password"
              sx={{
                fontWeight: 600,
                color: "#3A4553",
                fontSize: "0.82rem",
              }}
            >
              {t("auth.password")}
            </Typography>
            <Typography
              component={Link}
              href="/"
              sx={{
                fontSize: "0.8rem",
                fontWeight: 600,
                color: "primary.main",
                textDecoration: "none",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              {t("auth.forgotPassword")}
            </Typography>
          </Stack>
          <CustomTextField
            id="password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            fullWidth
            placeholder="••••••••"
            defaultValue="password"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IconLock size={18} color="#9AA5B5" />
                  </InputAdornment>
                ),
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
        </Box>

        <Button
          variant="contained"
          color="primary"
          size="large"
          fullWidth
          component={Link}
          href="/"
          sx={{
            mt: 0.5,
            py: 1.4,
            borderRadius: "10px",
            textTransform: "none",
            fontWeight: 700,
            fontSize: "1rem",
            boxShadow: "none",
            "&:hover": { boxShadow: "none", filter: "brightness(0.95)" },
          }}
        >
          {t("auth.login")}
        </Button>

        <Typography
          component={Link}
          href="/"
          sx={{
            display: "block",
            textAlign: "center",
            mt: 0.25,
            color: "primary.main",
            fontSize: "0.9rem",
            fontWeight: 600,
            textDecoration: "none",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          {t("auth.loginSso")}
        </Typography>
      </Stack>
    </Box>
  );
};

export default AuthLogin;
