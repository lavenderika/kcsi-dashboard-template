"use client";

import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import { IconPlugConnectedX } from "@tabler/icons-react";

export default function DisabledModule({
  title,
  moduleId,
}: {
  title: string;
  moduleId?: string | null;
}) {
  return (
    <Box
      sx={{
        minHeight: 320,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: 1.5,
        px: 3,
        py: 6,
        bgcolor: "background.paper",
        borderRadius: "18px",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <IconPlugConnectedX size={40} stroke={1.5} color="#7081b9" />
      <Typography variant="h5" sx={{ fontWeight: 600 }}>
        Module disabled
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 420 }}>
        <strong>{title}</strong>
        {moduleId ? (
          <>
            {" "}
            (<code>{moduleId}</code>)
          </>
        ) : null}{" "}
        is turned off in <code>src/modules/enabled.ts</code>. Enable it there to
        use this feature.
      </Typography>
      <Button component={Link} href="/" variant="contained" sx={{ mt: 1 }}>
        Back to Dashboard
      </Button>
    </Box>
  );
}
