"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Avatar,
  Box,
  Menu,
  Button,
  ListItemIcon,
  ListItemText,
  MenuItem,
  Typography,
} from "@mui/material";
import { IconListCheck, IconMail, IconUser } from "@tabler/icons-react";
import { useLocale } from "@/app/context/LocaleContext";

const Profile = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { t } = useLocale();

  return (
    <Box>
      <Button
        color="inherit"
        aria-label={t("header.myProfile")}
        aria-controls="msgs-menu"
        aria-haspopup="true"
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          minWidth: 0,
          px: 0.75,
          py: 0.5,
          borderRadius: "30px",
          textTransform: "none",
          color: "text.primary",
          gap: 1.25,
        }}
      >
        <Avatar
          src="/images/profile/user-1.png"
          alt="Mike Nielsen"
          sx={{
            width: 38,
            height: 38,
          }}
        />
        <Box
          component="span"
          sx={{
            display: { xs: "none", md: "inline-block" },
            textAlign: "left",
            lineHeight: 1.15,
          }}
        >
          <Typography
            component="span"
            sx={{ display: "block", fontWeight: 600, fontSize: "14px", lineHeight: 1.25 }}
          >
            Mike Nielsen
          </Typography>
          <Typography
            component="span"
            sx={{ display: "block", fontSize: "12px", color: "text.secondary", lineHeight: 1.25 }}
          >
            {t("common.admin")}
          </Typography>
        </Box>
      </Button>
      <Menu
        id="msgs-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        slotProps={{
          paper: {
            sx: {
              width: 200,
              mt: 1,
              borderRadius: "13px",
              boxShadow: "0 2px 6px rgba(37,83,185,.1)",
            },
          },
        }}
      >
        <MenuItem onClick={() => setAnchorEl(null)}>
          <ListItemIcon>
            <IconUser size={20} />
          </ListItemIcon>
          <ListItemText>{t("header.myProfile")}</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>
          <ListItemIcon>
            <IconMail size={20} />
          </ListItemIcon>
          <ListItemText>{t("header.myAccount")}</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>
          <ListItemIcon>
            <IconListCheck size={20} />
          </ListItemIcon>
          <ListItemText>{t("header.myTasks")}</ListItemText>
        </MenuItem>
        <Box sx={{ mt: 1, py: 1, px: 2 }}>
          <Button
            href="/authentication/login"
            variant="outlined"
            color="primary"
            component={Link}
            fullWidth
          >
            {t("common.logout")}
          </Button>
        </Box>
      </Menu>
    </Box>
  );
};

export default Profile;
