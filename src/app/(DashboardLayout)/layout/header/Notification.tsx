"use client";

import { useState } from "react";
import {
  Avatar,
  Badge,
  Box,
  Divider,
  IconButton,
  List,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Menu,
  Typography,
} from "@mui/material";
import { IconBell } from "@tabler/icons-react";
import { useLocale } from "@/app/context/LocaleContext";

const itemKeys = [
  {
    title: "header.notif.orderTitle",
    subtitle: "header.notif.orderSubtitle",
    time: "header.notif.orderTime",
  },
  {
    title: "header.notif.paymentTitle",
    subtitle: "header.notif.paymentSubtitle",
    time: "header.notif.paymentTime",
  },
  {
    title: "header.notif.stockTitle",
    subtitle: "header.notif.stockSubtitle",
    time: "header.notif.stockTime",
  },
] as const;

export default function Notification() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { t } = useLocale();

  return (
    <>
      <IconButton
        color="inherit"
        aria-label={t("header.notifications")}
        title={t("header.notifications")}
        aria-controls="notification-menu"
        aria-haspopup="true"
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          width: 40,
          height: 40,
          color: "text.secondary",
        }}
      >
        <Badge
          variant="dot"
          color="success"
          overlap="circular"
          sx={{
            "& .MuiBadge-badge": {
              top: 6,
              right: 6,
            },
          }}
        >
          <IconBell size={22} stroke={1.5} />
        </Badge>
      </IconButton>

      <Menu
        id="notification-menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        slotProps={{
          paper: {
            sx: {
              mt: 1.5,
              width: 320,
              borderRadius: "13px",
              boxShadow: "0 2px 6px rgba(37,83,185,.1)",
            },
          },
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {t("header.notifications")}
          </Typography>
          <Typography variant="subtitle2" color="textSecondary">
            {t("header.notificationsCount").replace(
              "{count}",
              String(itemKeys.length)
            )}
          </Typography>
        </Box>
        <Divider />
        <List disablePadding>
          {itemKeys.map((item) => (
            <ListItemButton key={item.title} onClick={() => setAnchorEl(null)}>
              <ListItemAvatar>
                <Avatar
                  src="/images/profile/user-1.png"
                  sx={{ width: 40, height: 40 }}
                />
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {t(item.title)}
                  </Typography>
                }
                secondary={
                  <>
                    <Typography
                      variant="caption"
                      color="textSecondary"
                      sx={{ display: "block" }}
                    >
                      {t(item.subtitle)}
                    </Typography>
                    <Typography variant="caption" color="primary">
                      {t(item.time)}
                    </Typography>
                  </>
                }
              />
            </ListItemButton>
          ))}
        </List>
      </Menu>
    </>
  );
}
