"use client";

import { Avatar, Box, LinearProgress, Stack, Typography } from "@mui/material";
import { IconTargetArrow } from "@tabler/icons-react";

const NewGoals = () => {
  return (
    <Box
      sx={{
        p: "30px",
        borderRadius: "18px",
        bgcolor: "#e1f5fa",
        boxShadow: "0 2px 6px rgba(37,83,185,.1)",
        height: "100%",
        minHeight: 179,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Avatar
        sx={{
          bgcolor: "#46caeb",
          width: 48,
          height: 48,
          mb: 5,
          color: "#fff",
        }}
      >
        <IconTargetArrow size={24} />
      </Avatar>
      <Stack direction="row" sx={{ justifyContent: "space-between", mb: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          New Goals
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 500, color: "primary.main" }}>
          83%
        </Typography>
      </Stack>
      <LinearProgress
        variant="determinate"
        value={83}
        sx={{
          height: 4,
          borderRadius: 6,
          bgcolor: "#f0f5f9",
          "& .MuiLinearProgress-bar": { borderRadius: 6, bgcolor: "primary.main" },
        }}
      />
    </Box>
  );
};

export default NewGoals;
