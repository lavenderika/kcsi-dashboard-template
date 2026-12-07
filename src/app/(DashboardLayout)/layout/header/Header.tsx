"use client";

import { useContext } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  styled,
  Stack,
  IconButton,
} from "@mui/material";
import { IconMenu2, IconMoon, IconSun } from "@tabler/icons-react";
import { DashboardContext } from "@/app/context/DashboardContext";
import { useColorMode } from "@/app/context/ColorModeContext";
import { useLocale } from "@/app/context/LocaleContext";
import Profile from "./Profile";
import Notification from "./Notification";
import Search from "./Search";
import Language from "./Language";
import Cart from "./Cart";

const AppBarStyled = styled(AppBar)(({ theme }) => ({
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 2px 6px rgba(0,0,0,.35)"
      : "0 2px 6px rgba(37,83,185,.1)",
  background: theme.palette.background.paper,
  justifyContent: "center",
  backdropFilter: "blur(4px)",
  minHeight: "64px",
  borderRadius: "13px",
  zIndex: theme.zIndex.appBar,
  position: "sticky",
  top: 0,
  [theme.breakpoints.up("sm")]: {
    minHeight: "70px",
  },
}));

const ToolbarStyled = styled(Toolbar)(({ theme }) => ({
  width: "100%",
  color: theme.palette.text.primary,
  minHeight: "64px !important",
  paddingLeft: "8px !important",
  paddingRight: "8px !important",
  gap: 2,
  [theme.breakpoints.up("sm")]: {
    minHeight: "70px !important",
    paddingLeft: "16px !important",
    paddingRight: "16px !important",
    gap: 4,
  },
}));

const Header = () => {
  const { isMobileSidebar, setIsMobileSidebar, isSidebarOpen, setSidebarOpen } =
    useContext(DashboardContext);
  const { mode, toggleColorMode } = useColorMode();
  const { t } = useLocale();

  const toggleSidebar = () => {
    const isMobile = window.matchMedia("(max-width: 1199.95px)").matches;
    if (isMobile) {
      setIsMobileSidebar(!isMobileSidebar);
    } else {
      setSidebarOpen(!isSidebarOpen);
    }
  };

  return (
    <AppBarStyled position="sticky" color="default" elevation={0} enableColorOnDark>
      <ToolbarStyled>
        <IconButton
          color="inherit"
          aria-label={t("common.menu")}
          title={t("common.menu")}
          onClick={toggleSidebar}
          sx={{
            width: { xs: 36, sm: 40 },
            height: { xs: 36, sm: 40 },
            color: "text.secondary",
            flexShrink: 0,
          }}
        >
          <IconMenu2 size={22} stroke={1.5} />
        </IconButton>

        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            justifyContent: "center",
            px: 1,
          }}
        >
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Search />
          </Box>
        </Box>

        <Stack
          direction="row"
          spacing={{ xs: 0, sm: 0.5 }}
          sx={{
            alignItems: "center",
            flexShrink: 0,
            flexWrap: "nowrap",
          }}
        >
          <Language />
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Cart />
          </Box>

          <IconButton
            color="inherit"
            aria-label={mode === "dark" ? t("common.lightMode") : t("common.darkMode")}
            title={mode === "dark" ? t("common.lightMode") : t("common.darkMode")}
            onClick={toggleColorMode}
            sx={{
              width: { xs: 36, sm: 40 },
              height: { xs: 36, sm: 40 },
              color: "text.secondary",
            }}
          >
            {mode === "dark" ? (
              <IconSun size={22} stroke={1.5} />
            ) : (
              <IconMoon size={22} stroke={1.5} />
            )}
          </IconButton>

          <Notification />
          <Profile />
        </Stack>
      </ToolbarStyled>
    </AppBarStyled>
  );
};

export default Header;
