"use client";

import { Box, Button, Typography } from "@mui/material";

const WelcomeCard = () => {
  return (
    <Box
      sx={{
        p: "30px",
        borderRadius: "18px",
        bgcolor: "background.paper",
        boxShadow: "0 2px 6px rgba(37,83,185,.1)",
        position: "relative",
        overflow: "hidden",
        minHeight: 170,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <Typography
        variant="h5"
        sx={{ fontWeight: 600, mb: 0.5, color: "text.primary", position: "relative", zIndex: 1 }}
      >
        Welcome Mike Nielsen
      </Typography>
      <Typography
        variant="subtitle2"
        color="textSecondary"
        sx={{ mb: 2.5, position: "relative", zIndex: 1 }}
      >
        Check all the statistics
      </Typography>
      <Button
        variant="contained"
        color="primary"
        sx={{
          alignSelf: "flex-start",
          boxShadow: "none",
          borderRadius: "25px",
          px: 3,
          position: "relative",
          zIndex: 1,
        }}
      >
        Visit Now
      </Button>
      <Box
        component="img"
        src="/images/backgrounds/congrats-character.svg"
        alt=""
        className="welcome-bg"
        sx={{
          position: "absolute",
          right: { xs: -20, sm: 0 },
          bottom: 0,
          width: { xs: 140, sm: 180, md: 200 },
          height: "auto",
          pointerEvents: "none",
        }}
      />
    </Box>
  );
};

export default WelcomeCard;
