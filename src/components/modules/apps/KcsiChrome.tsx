"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  Box,
  Breadcrumbs,
  CardContent,
  CardHeader,
  Divider,
  IconButton,
  Typography,
} from "@mui/material";
import { IconCircle, IconCode } from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

export function KcsiPageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        flexDirection: { xs: "column", sm: "row" },
        gap: 1.5,
        bgcolor: "background.paper",
        borderRadius: { xs: "16px", sm: "40px", md: "81px" },
        px: { xs: 2, sm: 2.5, md: 3.125 },
        pt: { xs: 2.5, sm: 3, md: 3.75 },
        pb: { xs: 2, sm: 2.5 },
        mb: { xs: 2.5, sm: 3, md: 3.75 },
        position: "relative",
        overflow: "hidden",
        width: "100%",
        minWidth: 0,
      }}
    >
      <Box sx={{ minWidth: 0, maxWidth: "100%" }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 600,
            mb: 0,
            fontSize: { xs: "1.25rem", sm: "1.5rem" },
            wordBreak: "break-word",
          }}
        >
          {title}
        </Typography>
        {subtitle ? (
          <Typography
            variant="subtitle2"
            sx={{ color: "text.secondary", mt: 0.5 }}
          >
            {subtitle}
          </Typography>
        ) : null}
      </Box>
      <Breadcrumbs
        aria-label="breadcrumb"
        separator={
          <IconCircle
            size={5}
            fill="currentColor"
            style={{ opacity: 0.6, margin: "0 5px" }}
          />
        }
        sx={{
          ml: { xs: 0, sm: 0 },
          maxWidth: "100%",
          "& .MuiBreadcrumbs-ol": {
            alignItems: "center",
            justifyContent: { xs: "flex-start", sm: "flex-end" },
            flexWrap: "wrap",
          },
          "& .MuiTypography-root": { fontSize: "0.875rem" },
        }}
      >
        <Typography
          component={Link}
          href="/"
          color="textPrimary"
          sx={{ textDecoration: "none" }}
        >
          Home
        </Typography>
        <Typography color="textPrimary">{title}</Typography>
      </Breadcrumbs>
    </Box>
  );
}

export function KcsiCodeAction() {
  return (
    <IconButton aria-label="view code" size="small" color="inherit">
      <IconCode size={20} />
    </IconButton>
  );
}

export function KcsiChildCard({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <BlankCard
      sx={{
        width: "100%",
        minWidth: 0,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
      }}
    >
      <CardHeader
        title={title}
        action={action ?? <KcsiCodeAction />}
        sx={{
          px: { xs: 2, sm: 3 },
          py: { xs: 1.5, sm: 2 },
          "& .MuiCardHeader-title": {
            fontSize: { xs: "1rem", sm: "1.125rem" },
            fontWeight: 600,
          },
          "& .MuiCardHeader-action": { alignSelf: "center", m: 0 },
        }}
      />
      <Divider />
      <CardContent
        sx={{
          p: { xs: 2, sm: "24px", md: "30px" },
          "&:last-child": { pb: { xs: 2, sm: "24px", md: "30px" } },
          // Tables / wide content scroll on mobile instead of blowing the layout
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {children}
      </CardContent>
    </BlankCard>
  );
}

export function KcsiParentCard({
  title,
  children,
  action,
  footer,
}: {
  title?: string;
  children: ReactNode;
  action?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <BlankCard sx={{ mb: 3, width: "100%", minWidth: 0 }}>
      {title ? (
        <>
          <CardHeader
            title={title}
            action={action}
            sx={{
              px: { xs: 2, sm: 3 },
              py: { xs: 1.5, sm: 2 },
              "& .MuiCardHeader-title": {
                fontSize: { xs: "1rem", sm: "1.125rem" },
                fontWeight: 600,
              },
              "& .MuiCardHeader-action": { alignSelf: "center", m: 0 },
            }}
          />
          <Divider />
        </>
      ) : null}
      <CardContent
        sx={{
          p: { xs: 2, sm: "24px", md: "30px" },
          "&:last-child": {
            pb: footer ? 0 : { xs: 2, sm: "24px", md: "30px" },
          },
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {children}
      </CardContent>
      {footer ? (
        <>
          <Divider />
          <Box sx={{ px: 3, py: 2 }}>{footer}</Box>
        </>
      ) : null}
    </BlankCard>
  );
}
