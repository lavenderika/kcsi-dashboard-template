"use client";

import { Box, Button, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

const WelcomeBanner = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        p: "30px",
        borderRadius: "18px",
        bgcolor: "background.paper",
        boxShadow: theme.shadows[9],
        position: "relative",
        overflow: "hidden",
        minHeight: 170,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 0.5, color: "text.primary" }}>
        Welcome to KCSI Template
      </Typography>
      <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 2.5 }}>
        Check all the statistics
      </Typography>
      <Button
        variant="contained"
        color="primary"
        sx={{ alignSelf: "flex-start", boxShadow: "none", borderRadius: "999px", px: 3 }}
      >
        Visit Now
      </Button>
      <Box
        component="img"
        src="/images/backgrounds/welcome-illustration.svg"
        alt=""
        sx={{
          position: "absolute",
          right: -10,
          bottom: -8,
          width: { xs: 140, md: 180 },
          height: "auto",
          pointerEvents: "none",
        }}
      />
    </Box>
  );
};

export default WelcomeBanner;
