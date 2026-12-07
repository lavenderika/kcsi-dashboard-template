"use client";

import Link from "next/link";
import {
  Box,
  Breadcrumbs,
  Typography,
} from "@mui/material";
import { IconChevronRight } from "@tabler/icons-react";

export default function KcsiPageShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ width: "100%", minWidth: 0 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", sm: "row" },
          gap: 1.5,
          bgcolor: "background.paper",
          borderRadius: { xs: "12px", sm: "13px" },
          px: { xs: 2, sm: 3 },
          py: { xs: 2, sm: 2.5 },
          mb: { xs: 2.5, sm: 3 },
          boxShadow: (t) =>
            t.palette.mode === "dark"
              ? "0 2px 6px rgba(0,0,0,.35)"
              : "0 2px 6px rgba(37,83,185,.08)",
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          sx={{ fontSize: { xs: "1.25rem", sm: "1.5rem" }, wordBreak: "break-word" }}
        >
          {title}
        </Typography>
        <Breadcrumbs
          separator={<IconChevronRight size={16} />}
          aria-label="breadcrumb"
          sx={{
            maxWidth: "100%",
            "& .MuiBreadcrumbs-ol": { flexWrap: "wrap" },
            "& .MuiBreadcrumbs-separator": { mx: 0.5 },
          }}
        >
          <Typography
            component={Link}
            href="/"
            color="textSecondary"
            sx={{ textDecoration: "none", fontSize: 14, "&:hover": { color: "primary.main" } }}
          >
            Home
          </Typography>
          <Typography color="textPrimary" fontSize={14} fontWeight={600}>
            {title}
          </Typography>
        </Breadcrumbs>
      </Box>
      {children}
    </Box>
  );
}
