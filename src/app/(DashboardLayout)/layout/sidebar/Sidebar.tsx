"use client";

import { useMediaQuery, Box, Drawer } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import SidebarItems from "./SidebarItems";
import { useContext, useEffect, useState } from "react";
import { DashboardContext } from "@/app/context/DashboardContext";

const Sidebar = () => {
  const theme = useTheme();
  const lgMatch = useMediaQuery(theme.breakpoints.up("lg"));
  const [lgUp, setLgUp] = useState(false);
  useEffect(() => {
    setLgUp(lgMatch);
  }, [lgMatch]);
  const {
    isMobileSidebar,
    setIsMobileSidebar,
    isSidebarOpen,
  } = useContext(DashboardContext);
  const sidebarWidth = "270px";

  const paperSx = {
    width: sidebarWidth,
    boxSizing: "border-box" as const,
    borderRight: 0,
    boxShadow:
      theme.palette.mode === "dark"
        ? "0 2px 6px rgba(0,0,0,.35)"
        : "0 2px 6px rgba(37,83,185,.1)",
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
  };

  if (lgUp) {
    return (
      <Box
        sx={{
          width: isSidebarOpen ? sidebarWidth : 0,
          flexShrink: 0,
          zIndex: 100,
          borderRadius: "13px",
          transition: theme.transitions.create("width", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          overflow: "hidden",
        }}
      >
        <Drawer
          anchor="left"
          open={isSidebarOpen}
          variant="persistent"
          slotProps={{
            paper: {
              sx: {
                ...paperSx,
                position: "fixed",
                top: "16px",
                left: "16px",
                bottom: "16px",
                height: "calc(100% - 32px)",
                borderRadius: "13px",
                visibility: isSidebarOpen ? "visible" : "hidden",
              },
            },
          }}
        >
          <SidebarItems />
        </Drawer>
      </Box>
    );
  }

  return (
    <Drawer
      anchor="left"
      open={isMobileSidebar}
      onClose={() => setIsMobileSidebar(false)}
      variant="temporary"
      ModalProps={{ keepMounted: true }}
      slotProps={{
        paper: {
          sx: {
            ...paperSx,
            width: { xs: "min(270px, calc(100vw - 24px))", sm: sidebarWidth },
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            borderRadius: "13px",
            m: 1,
            height: "calc(100% - 16px)",
            maxHeight: "calc(100% - 16px)",
          },
        },
      }}
    >
      <SidebarItems />
    </Drawer>
  );
};

export default Sidebar;
