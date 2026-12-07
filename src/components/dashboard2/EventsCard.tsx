"use client";

import { Avatar, AvatarGroup, Box, Stack, Typography } from "@mui/material";

const EventsCard = () => {
  return (
    <Box
      sx={{
        borderRadius: "18px",
        bgcolor: "#ffede9",
        boxShadow: "0 2px 6px rgba(37,83,185,.1)",
        height: "100%",
        minHeight: 389,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <Box sx={{ p: "30px", pb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          Figma Tips and Tricks with Stephan
        </Typography>
        <Typography variant="subtitle2" color="textSecondary">
          Checkout latest events going to happen in USA.
        </Typography>
      </Box>

      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Box
          component="img"
          src="/images/backgrounds/events-gifts.svg"
          alt=""
          sx={{ width: "100%", maxWidth: 220, height: "auto" }}
        />
      </Box>

      <Box sx={{ bgcolor: "#ffede9", p: 3, pt: 1 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
          <AvatarGroup
            max={4}
            sx={{
              "& .MuiAvatar-root": {
                width: 32,
                height: 32,
                border: "2px solid #ffede9",
              },
            }}
          >
            <Avatar src="/images/profile/user-2.png" />
            <Avatar src="/images/profile/user-3.png" />
            <Avatar src="/images/profile/user-4.png" />
          </AvatarGroup>
          <Box
            sx={{
              bgcolor: "#fb977d",
              color: "#fff",
              px: 1.5,
              py: 0.5,
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            18+
          </Box>
        </Stack>
      </Box>
    </Box>
  );
};

export default EventsCard;
