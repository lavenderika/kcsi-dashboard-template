"use client";

import { useContext } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Avatar,
  Box,
  Chip,
  IconButton,
  ListItemButton,
  ListItemIcon,
  Typography,
} from "@mui/material";
import { Sidebar as MUI_Sidebar, Menu, Submenu } from "react-mui-sidebar";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import Menuitems from "./MenuItems";
import Scrollbar from "@/components/shared/Scrollbar";
import { useColorMode } from "@/app/context/ColorModeContext";
import { DashboardContext } from "@/app/context/DashboardContext";
import { useLocale } from "@/app/context/LocaleContext";
import { useNavLoading } from "@/components/shared/NavigationLoading";
import AppLogo from "@/components/shared/AppLogo";
import { resolveMenuKey } from "@/i18n/menuKeys";
import { accentSoftRgba } from "@/utils/theme/accents";

type NavigateFn = (href: string, external?: boolean) => void;
type TranslateFn = (key: string, fallback?: string) => string;

const labelFor = (item: any, t: TranslateFn) => {
  const key = resolveMenuKey(item);
  if (key) return t(key, item.title ?? item.subheader ?? "");
  return item.title ?? item.subheader ?? "";
};

const renderMenuItems = (
  items: any[],
  pathDirect: string,
  navigate: NavigateFn,
  t: TranslateFn
) => {
  return items.map((item) => {
    if (item.subheader) {
      const heading = labelFor(item, t);
      return (
        <Box sx={{ margin: "0 -8px" }} key={item.subheader}>
          <Menu subHeading={heading}>
            <></>
          </Menu>
        </Box>
      );
    }

    if (item.children) {
      return (
        <Submenu
          key={item.id}
          title={labelFor(item, t)}
          borderRadius="0 24px 24px 0"
          icon={
            item.icon ? (
              <Icon icon={"solar:" + item.icon} width={22} height={22} />
            ) : (
              <Icon icon="mdi:circle" width={6} height={6} />
            )
          }
        >
          {renderMenuItems(item.children, pathDirect, navigate, t)}
        </Submenu>
      );
    }

    const href =
      item.href && String(item.href).length > 0 ? String(item.href) : undefined;
    const external = Boolean(
      item.external || (href && /^https?:\/\//i.test(href))
    );
    const selected = Boolean(href && pathDirect === href);
    const disabled = Boolean(item.disabled) || !href;
    const title = labelFor(item, t);

    const content = (
      <>
        <ListItemIcon
          sx={{
            minWidth: 0,
            width: 40,
            height: 36,
            mr: "8px",
            color: "inherit",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {item.icon ? (
            <Icon icon={"solar:" + item.icon} width={22} height={22} />
          ) : (
            <Icon icon="mdi:circle" width={6} height={6} />
          )}
        </ListItemIcon>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            sx={{
              fontSize: "14px",
              lineHeight: 1.2,
              fontWeight: 400,
              color: "inherit",
            }}
          >
            {title}
          </Typography>
          {item.subtitle ? (
            <Typography
              variant="caption"
              sx={{ display: "block", opacity: 0.7, lineHeight: 1.2, mt: 0.25 }}
            >
              {item.subtitle}
            </Typography>
          ) : null}
        </Box>
        {item.chip ? (
          <Chip
            label={item.chip}
            size="small"
            sx={{
              height: 22,
              minWidth: 22,
              ml: 1,
              bgcolor: "#707a82",
              color: "#fff",
              fontWeight: 600,
              fontSize: "12px",
              "& .MuiChip-label": { px: "7px" },
            }}
          />
        ) : null}
      </>
    );

    if (disabled) {
      return (
        <ListItemButton
          key={item.id}
          disabled
          sx={{ opacity: 0.6, borderRadius: "0 24px 24px 0" }}
        >
          {content}
        </ListItemButton>
      );
    }

    return (
      <ListItemButton
        key={item.id}
        selected={selected}
        onClick={() => navigate(href!, external)}
        sx={{ borderRadius: "0 24px 24px 0" }}
      >
        {content}
      </ListItemButton>
    );
  });
};

const SidebarItems = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { start: startNavLoading } = useNavLoading();
  const { mode, accentMain } = useColorMode();
  const { t } = useLocale();
  const isDark = mode === "dark";
  const { setIsMobileSidebar } = useContext(DashboardContext);
  const pill = isDark ? accentSoftRgba(accentMain, 0.18) : accentSoftRgba(accentMain, 0.12);
  // light mode uses a soft tint closer to primary.light feel
  const pillBg = isDark ? pill : accentSoftRgba(accentMain, 0.14);

  const navigate: NavigateFn = (href, external) => {
    if (external) {
      window.open(href, "_blank", "noopener,noreferrer");
      setIsMobileSidebar(false);
      return;
    }
    if (href !== pathname) startNavLoading();
    router.push(href);
    setTimeout(() => setIsMobileSidebar(false), 50);
  };

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
        color: "text.primary",
        overflow: "hidden",
        "& .MuiListSubheader-root": {
          fontWeight: 700,
          fontSize: "12px",
          lineHeight: "26px",
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          opacity: 0.5,
          color: "text.primary",
          bgcolor: "transparent",
          px: "4px",
        },
        "& .MuiListItemButton-root": {
          position: "relative",
          zIndex: 1,
          whiteSpace: "nowrap",
          mb: "2px",
          py: "6px",
          pr: "10px",
          pl: 0,
          borderRadius: "0 24px 24px 0",
          color: "text.primary",
          fontWeight: 400,
          backgroundColor: "transparent !important",
          "& .MuiTypography-root": {
            color: "inherit",
            fontSize: "14px",
            fontWeight: 400,
          },
          "& .MuiListItemIcon-root": {
            color: isDark ? "rgba(255,255,255,0.72)" : "#5A6A85",
          },
          "&:hover, &.Mui-selected": {
            ml: "-20px",
            pl: "20px",
            width: "calc(100% + 20px)",
            // Dark mode: keep text/icons bright; light mode: use accent
            color: `${isDark ? "#FFFFFF" : accentMain} !important`,
            backgroundColor: `${pillBg} !important`,
            "& .MuiTypography-root": {
              color: `${isDark ? "#FFFFFF" : accentMain} !important`,
            },
            "& .MuiListItemIcon-root, & svg": {
              color: `${isDark ? "#FFFFFF" : accentMain} !important`,
            },
          },
        },
        "& a": { textDecoration: "none !important" },
      }}
    >
      <Box
        sx={{
          minHeight: 72,
          height: 72,
          px: "22px",
          display: "flex",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        <AppLogo variant="icon" height={44} />
      </Box>

      <Box sx={{ flex: 1, minHeight: 0 }}>
        <Scrollbar sx={{ height: "100%" }}>
          <Box sx={{ px: "20px", pb: 2 }}>
            <MUI_Sidebar
              width="100%"
              showProfile={false}
              themeColor={accentMain}
              themeSecondaryColor={pillBg}
            >
              {renderMenuItems(Menuitems, pathname, navigate, t)}
            </MUI_Sidebar>
          </Box>
        </Scrollbar>
      </Box>

      <Box sx={{ px: "20px", pb: "20px", pt: 1, flexShrink: 0 }}>
        <Box
          sx={{
            p: "14px 16px",
            bgcolor: pillBg,
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", minWidth: 0 }}>
            <Avatar
              src="/images/profile/user-1.png"
              alt="Mike"
              sx={{ width: 45, height: 45 }}
            />
            <Box sx={{ ml: 1.5, minWidth: 0 }}>
              <Typography sx={{ fontWeight: 600, fontSize: "15px", lineHeight: 1.3 }}>
                Mike
              </Typography>
              <Typography sx={{ fontSize: "13px", color: "text.secondary", lineHeight: 1.3 }}>
                {t("common.admin")}
              </Typography>
            </Box>
          </Box>
          <IconButton
            component={Link}
            href="/apps/user-profile/profile"
            aria-label={t("header.myProfile")}
            sx={{ color: accentMain, bgcolor: "background.paper" }}
          >
            <IconArrowRight size={18} />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default SidebarItems;
