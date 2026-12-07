"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import {
  Box,
  Breadcrumbs,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  IconButton,
  Slider,
  Stack,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { IconCircle, IconCode, IconVolume, IconVolume2 } from "@tabler/icons-react";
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
        Slider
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
        <Typography color="textPrimary">Slider</Typography>
      </Breadcrumbs>
    </Box>
  );
}

function CodeAction() {
  return (
    <IconButton aria-label="view code" size="small" color="inherit">
      <IconCode size={20} />
    </IconButton>
  );
}

function ChildCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <BlankCard
      sx={{
        width: "100%",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
      }}
    >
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
      <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
        {children}
      </CardContent>
    </BlankCard>
  );
}

function ParentCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <BlankCard sx={{ mb: 3 }}>
      <CardHeader
        title={title}
        sx={{
          px: 3,
          py: 2,
          "& .MuiCardHeader-title": { fontSize: "1.125rem", fontWeight: 600 },
        }}
      />
      <Divider />
      <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
        {children}
      </CardContent>
    </BlankCard>
  );
}

const CustomSlider = styled(Slider)(({ theme }) => ({
  "& .MuiSlider-rail": {
    height: "9px",
    borderRadius: "9px",
    opacity: 1,
    backgroundColor: theme.palette.grey[200],
  },
  "& .MuiSlider-thumb": {
    borderRadius: "50%",
    backgroundColor: theme.palette.primary.main,
    width: "23px",
    height: "23px",
  },
  "& .MuiSlider-track": {
    height: "9px",
    borderRadius: "9px",
  },
}));

const RangeCustomSlider = styled(Slider)(({ theme }) => ({
  "& .MuiSlider-rail": {
    height: "9px",
    borderRadius: "9px",
    opacity: 1,
    backgroundColor: theme.palette.grey[200],
  },
  "& .MuiSlider-thumb": {
    borderRadius: "50%",
    backgroundColor: theme.palette.primary.main,
    width: "23px",
    height: "23px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  "& .MuiSlider-track": {
    height: "9px",
  },
}));

function AirbnbThumbComponent(
  props: HTMLAttributes<unknown> & { children?: ReactNode; ownerState?: unknown }
) {
  const { children, ownerState: _ownerState, ...other } = props;
  return (
    <span
      {...other}
      style={{
        ...((other.style as object) || {}),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
      <span
        style={{ height: 9, width: 2, backgroundColor: "#fff", marginLeft: 0 }}
      />
      <span
        style={{
          height: 14,
          width: 2,
          backgroundColor: "#fff",
          marginLeft: 2,
        }}
      />
      <span
        style={{
          height: 9,
          width: 2,
          backgroundColor: "#fff",
          marginLeft: 2,
        }}
      />
    </span>
  );
}

function VolumeDemo() {
  const [value, setValue] = useState(30);

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <IconVolume2 size={20} />
      <CustomSlider
        aria-label="volume slider"
        value={value}
        onChange={(_, newValue) => setValue(newValue as number)}
      />
      <IconVolume size={20} />
    </Stack>
  );
}

function VolumeStackDemo() {
  const [value, setValue] = useState(30);

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <IconVolume2 size={20} />
      <Slider
        aria-label="Volume"
        value={value}
        onChange={(_, newValue) => setValue(newValue as number)}
      />
      <IconVolume size={20} />
    </Stack>
  );
}

function DiscreteDemo() {
  return (
    <Slider
      defaultValue={30}
      step={10}
      marks
      min={0}
      max={100}
      valueLabelDisplay="auto"
      aria-label="discrete slider"
    />
  );
}

export default function SliderApp() {
  return (
    <Box>
      <PageHeader />
      <ParentCard title="Slider">
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 4, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Custom">
              <CustomSlider defaultValue={30} />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 4, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Volume">
              <VolumeDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 4, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Range">
              <RangeCustomSlider
                valueLabelDisplay="auto"
                slots={{ thumb: AirbnbThumbComponent }}
                defaultValue={[20, 40]}
              />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 4, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Default">
              <Slider defaultValue={30} />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 4, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Disabled">
              <Slider disabled defaultValue={30} />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 4, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Volume">
              <VolumeStackDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 4, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Discrete">
              <DiscreteDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 4, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Range Default">
              <Slider defaultValue={[20, 40]} valueLabelDisplay="auto" />
            </ChildCard>
          </Grid>
        </Grid>
      </ParentCard>
    </Box>
  );
}
