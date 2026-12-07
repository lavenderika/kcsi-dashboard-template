"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  Avatar,
  Badge,
  Box,
  Breadcrumbs,
  Button,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { IconCircle, IconCode } from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

function PageHeader() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        flexDirection: { xs: "column", sm: "row" },
        gap: 1.5,
        bgcolor: "background.paper",
        borderRadius: "81px",
        px: { xs: 2.5, sm: 3.125 },
        pt: 3.75,
        pb: 2.5,
        mb: 3.75,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 0 }}>
        Banner
      </Typography>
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
          ml: { xs: "auto", sm: 0 },
          "& .MuiBreadcrumbs-ol": {
            alignItems: "center",
            justifyContent: "flex-end",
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
        <Typography color="textPrimary">Banner</Typography>
      </Breadcrumbs>
    </Box>
  );
}

function CodeAction() {
  return (
    <IconButton aria-label="code" size="small" color="inherit">
      <IconCode size={20} />
    </IconButton>
  );
}

function BannerShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <BlankCard>
      <CardHeader
        title={title}
        action={<CodeAction />}
        sx={{
          px: 3,
          py: 2,
          "& .MuiCardHeader-title": { fontSize: "1.125rem", fontWeight: 600 },
          "& .MuiCardHeader-action": { alignSelf: "center", m: 0 },
        }}
      />
      <Divider />
      {children}
    </BlankCard>
  );
}

function TransactionBanner() {
  return (
    <BannerShell title="Transaction">
      <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
        <BlankCard
          sx={{
            bgcolor: "grey.100",
            overflow: "hidden",
            position: "relative",
            p: 0,
          }}
        >
          <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
            <Grid container spacing={3} sx={{ justifyContent: "space-between" }}>
              <Grid
                size={{ sm: 6 }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  textAlign: { xs: "center", sm: "left" },
                }}
              >
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Track your every Transaction Easily
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    color="textPrimary"
                    sx={{ mt: 2, mb: 2 }}
                  >
                    Track and record your every income and expence easily to
                    control your balance.
                  </Typography>
                  <Button
                    variant="contained"
                    color="secondary"
                    sx={{ boxShadow: "none", borderRadius: "25px" }}
                  >
                    Download
                  </Button>
                </Box>
              </Grid>
              <Grid size={{ sm: 4 }}>
                <Box
                  component="img"
                  src="/images/backgrounds/congrats-character.svg"
                  alt="transaction"
                  sx={{
                    width: "100%",
                    maxWidth: 220,
                    display: "block",
                    mx: "auto",
                    mb: { xs: 0, sm: "-150px" },
                  }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </BlankCard>
      </CardContent>
    </BannerShell>
  );
}

function NotificationBanner() {
  return (
    <BannerShell title="Notification">
      <CardContent
        sx={{
          p: "30px",
          textAlign: "center",
          "&:last-child": { pb: "30px" },
        }}
      >
        <Typography
          variant="subtitle1"
          color="textPrimary"
          sx={{
            textAlign: "center",
            mb: 2,
            textTransform: "uppercase",
          }}
        >
          Level Up
        </Typography>
        <Box
          component="img"
          src="/images/backgrounds/gold-medal.svg"
          alt="medal"
          sx={{ width: 120, height: "auto", mx: "auto", display: "block" }}
        />
        <Typography
          variant="h5"
          sx={{ fontWeight: 600, textAlign: "center", mt: 3, mb: 1 }}
        >
          You reach all Notifications
        </Typography>
        <Typography
          variant="subtitle1"
          color="textPrimary"
          sx={{ textAlign: "center", mb: 2 }}
        >
          Congratulations, Tap to continue next task.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{ boxShadow: "none", borderRadius: "25px" }}
        >
          Yes, Got it!
        </Button>
      </CardContent>
    </BannerShell>
  );
}

function ErrorBanner() {
  return (
    <BannerShell title="Error">
      <CardContent
        sx={{
          p: "30px",
          textAlign: "center",
          "&:last-child": { pb: "30px" },
        }}
      >
        <Box
          component="img"
          src="/images/backgrounds/error-banner.svg"
          alt="error"
          sx={{ width: 180, height: "auto", mx: "auto", display: "block" }}
        />
        <Typography
          variant="h5"
          sx={{ fontWeight: 600, textAlign: "center", mt: 3 }}
        >
          Oops something went wrong!
        </Typography>
        <Typography
          variant="subtitle1"
          color="textPrimary"
          sx={{ textAlign: "center", mt: 1, mb: 2 }}
        >
          Trying again to bypasses these temporary error.
        </Typography>
        <Button
          variant="contained"
          color="error"
          size="large"
          sx={{ boxShadow: "none", borderRadius: "25px" }}
        >
          Retry
        </Button>
      </CardContent>
    </BannerShell>
  );
}

function EmptyCartBanner() {
  return (
    <BannerShell title="Empty Cart">
      <CardContent
        sx={{
          p: "30px",
          textAlign: "center",
          "&:last-child": { pb: "30px" },
        }}
      >
        <Box
          component="img"
          src="/images/products/empty-shopping-cart.svg"
          alt="empty cart"
          sx={{ width: 180, height: "auto", mx: "auto", display: "block" }}
        />
        <Typography
          variant="h5"
          sx={{ fontWeight: 600, textAlign: "center", mt: 3 }}
        >
          Oop, Your cart is empty!
        </Typography>
        <Typography
          variant="subtitle1"
          color="textPrimary"
          sx={{ textAlign: "center", mt: 1, mb: 2 }}
        >
          Get back to shopping and get rewards from it.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{ boxShadow: "none", borderRadius: "25px" }}
        >
          Go for shopping!
        </Button>
      </CardContent>
    </BannerShell>
  );
}

function FriendCardBanner() {
  return (
    <BannerShell title="Friend Card">
      <CardContent
        sx={{
          p: "30px",
          textAlign: "center",
          "&:last-child": { pb: "30px" },
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: 600, textAlign: "center", mb: 3 }}
        >
          Mutual Friend Revealed
        </Typography>
        <Badge
          badgeContent="1"
          color="error"
          overlap="circular"
          sx={{
            "& .MuiBadge-badge": {
              top: "14%",
              right: "14%",
            },
          }}
        >
          <Avatar
            src="/images/profile/user-1.jpg"
            alt="Tommoie Henderson"
            sx={{ width: 140, height: 140, mx: "auto" }}
          />
        </Badge>
        <Typography
          variant="h5"
          sx={{ fontWeight: 600, textAlign: "center", mt: 3 }}
        >
          Tommoie Henderson
        </Typography>
        <Typography
          variant="subtitle1"
          color="textPrimary"
          sx={{ textAlign: "center", mt: 1, mb: 2 }}
        >
          Accept the request and type a message.
        </Typography>
        <Stack direction="row" spacing={2} sx={{ justifyContent: "center" }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            sx={{ boxShadow: "none", borderRadius: "25px" }}
          >
            Accept
          </Button>
          <Button
            variant="outlined"
            color="error"
            size="large"
            sx={{
              borderRadius: "25px",
              "&:hover": {
                bgcolor: "error.main",
                color: "common.white",
              },
            }}
          >
            Remove
          </Button>
        </Stack>
      </CardContent>
    </BannerShell>
  );
}

export default function BannersApp() {
  return (
    <Box>
      <PageHeader />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Grid container spacing={3}>
            <Grid size={12}>
              <TransactionBanner />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <ErrorBanner />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <EmptyCartBanner />
            </Grid>
          </Grid>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <Grid container spacing={3}>
            <Grid size={12}>
              <NotificationBanner />
            </Grid>
            <Grid size={12}>
              <FriendCardBanner />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
