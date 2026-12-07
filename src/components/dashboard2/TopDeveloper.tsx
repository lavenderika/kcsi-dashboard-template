"use client";

import { Avatar, Box, Stack, Typography } from "@mui/material";

const TopDeveloper = () => {
  return (
    <Box
      sx={{
        p: "30px",
        borderRadius: "18px",
        bgcolor: "primary.main",
        color: "#fff",
        boxShadow: "0 2px 6px rgba(37,83,185,.1)",
        height: "100%",
        minHeight: 188,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Typography variant="subtitle2" sx={{ opacity: 0.85, mb: 1.5, fontSize: 12 }}>
        #1 in DevOps
      </Typography>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Avatar src="/images/profile/user-2.png" alt="Adam Johnson" sx={{ width: 48, height: 48 }} />
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 600, color: "#fff" }}>
            Adam Johnson
          </Typography>
          <Typography variant="subtitle2" sx={{ opacity: 0.85, color: "#fff" }}>
            Top Developer
          </Typography>
        </Box>
      </Stack>
      <Box
        sx={{
          position: "absolute",
          right: -20,
          bottom: -30,
          width: 100,
          height: 100,
          borderRadius: "50%",
          bgcolor: "rgba(255,255,255,0.08)",
        }}
      />
    </Box>
  );
};

export default TopDeveloper;
