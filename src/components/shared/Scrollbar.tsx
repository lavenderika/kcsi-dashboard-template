"use client";

import { useEffect, useState } from "react";
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css";
import Box from "@mui/material/Box";
import { SxProps, Theme } from "@mui/material/styles";
import { styled } from "@mui/material/styles";
import { useMediaQuery, useTheme } from "@mui/material";

const SimpleBarStyle = styled(SimpleBar)(({ theme }) => {
  const isDark = theme.palette.mode === "dark";
  return {
    maxHeight: "100%",
    backgroundColor: "transparent",
    "& .simplebar-wrapper, & .simplebar-mask, & .simplebar-offset, & .simplebar-content-wrapper, & .simplebar-content":
      {
        backgroundColor: "transparent",
      },
    "& .simplebar-track": {
      backgroundColor: "transparent",
    },
    "& .simplebar-track.simplebar-vertical, & .simplebar-track.simplebar-horizontal":
      {
        backgroundColor: isDark
          ? "rgba(255,255,255,0.06)"
          : "rgba(15,23,42,0.04)",
      },
    "& .simplebar-scrollbar:before": {
      backgroundColor: isDark
        ? "rgba(255,255,255,0.38)"
        : "rgba(90,106,133,0.45)",
    },
    "& .simplebar-scrollbar.simplebar-visible:before": {
      opacity: 1,
      backgroundColor: isDark
        ? "rgba(255,255,255,0.55)"
        : "rgba(90,106,133,0.65)",
    },
  };
});

interface PropsType {
  children: React.ReactElement | React.ReactNode;
  sx?: SxProps<Theme>;
}

const Scrollbar = (props: PropsType) => {
  const { children, sx, ...other } = props;
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const lgDownMatch = useMediaQuery((t: Theme) => t.breakpoints.down("lg"));
  const [lgDown, setLgDown] = useState(false);
  useEffect(() => {
    setLgDown(lgDownMatch);
  }, [lgDownMatch]);

  // Native scroll on mobile — must allow vertical overflow + fill parent height
  if (lgDown) {
    return (
      <Box
        sx={[
          {
            height: "100%",
            maxHeight: "100%",
            overflowY: "auto",
            overflowX: "hidden",
            WebkitOverflowScrolling: "touch",
            overscrollBehavior: "contain",
            backgroundColor: "transparent",
            scrollbarWidth: "thin",
            scrollbarColor: isDark
              ? "rgba(255,255,255,0.35) rgba(255,255,255,0.06)"
              : "rgba(90,106,133,0.45) rgba(15,23,42,0.04)",
            "&::-webkit-scrollbar": { width: 8, height: 8 },
            "&::-webkit-scrollbar-track": {
              background: isDark
                ? "rgba(255,255,255,0.06)"
                : "rgba(15,23,42,0.04)",
            },
            "&::-webkit-scrollbar-thumb": {
              background: isDark
                ? "rgba(255,255,255,0.35)"
                : "rgba(90,106,133,0.45)",
              borderRadius: 8,
            },
          },
          ...(sx ? (Array.isArray(sx) ? sx : [sx]) : []),
        ]}
        {...other}
      >
        {children}
      </Box>
    );
  }

  return (
    <SimpleBarStyle sx={sx} {...other}>
      {children}
    </SimpleBarStyle>
  );
};

export default Scrollbar;
