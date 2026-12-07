"use client";

import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import {
  Box,
  Breadcrumbs,
  CardContent,
  CardHeader,
  Divider,
  FormControlLabel,
  FormGroup,
  Grid,
  IconButton,
  Switch,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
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
        Switch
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
        <Typography color="textPrimary">Switch</Typography>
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

const CustomSwitch = styled((props: ComponentProps<typeof Switch>) => (
  <Switch {...props} />
))(({ theme }) => ({
  "&.MuiSwitch-root": {
    width: "68px",
    height: "49px",
  },
  "& .MuiButtonBase-root": {
    top: "6px",
    left: "6px",
  },
  "& .MuiButtonBase-root.Mui-checked .MuiSwitch-thumb": {
    backgroundColor: theme.palette.primary.main,
  },
  "& .MuiSwitch-thumb": {
    width: "18px",
    height: "18px",
    borderRadius: "6px",
  },
  "& .MuiSwitch-track": {
    backgroundColor: theme.palette.grey[200],
    opacity: 1,
    borderRadius: "5px",
  },
  "& .MuiSwitch-switchBase": {
    "&.Mui-checked": {
      "& + .MuiSwitch-track": {
        backgroundColor: theme.palette.primary.main,
        opacity: 0.18,
      },
    },
  },
}));

function CustomDemo() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <CustomSwitch checked />
      <CustomSwitch />
      <CustomSwitch disabled defaultChecked />
      <CustomSwitch disabled />
    </Box>
  );
}

function DefaultDemo() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <Switch defaultChecked />
      <Switch />
      <Switch disabled defaultChecked />
      <Switch disabled />
    </Box>
  );
}

function DefaultWithLabelDemo() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <FormGroup>
        <FormControlLabel control={<Switch defaultChecked />} label="Label" />
        <FormControlLabel disabled control={<Switch />} label="Disabled" />
      </FormGroup>
    </Box>
  );
}

function SizesDemo() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <Switch defaultChecked size="small" />
      <Switch defaultChecked />
    </Box>
  );
}

function DefaultColorsDemo() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <Switch defaultChecked />
      <Switch defaultChecked color="secondary" />
      <Switch defaultChecked color="error" />
      <Switch defaultChecked color="warning" />
      <Switch defaultChecked color="success" />
      <Switch defaultChecked color="default" />
    </Box>
  );
}

function PlacementDemo() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <FormGroup aria-label="position" row>
        <FormControlLabel
          value="top"
          control={<Switch color="primary" />}
          label="Top"
          labelPlacement="top"
        />
        <FormControlLabel
          value="start"
          control={<Switch color="primary" />}
          label="Start"
          labelPlacement="start"
        />
        <FormControlLabel
          value="bottom"
          control={<Switch color="primary" />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel
          value="end"
          control={<Switch color="primary" />}
          label="End"
          labelPlacement="end"
        />
      </FormGroup>
    </Box>
  );
}

export default function SwitchApp() {
  return (
    <Box>
      <PageHeader />
      <ParentCard title="Switch">
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Custom">
              <CustomDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Default">
              <DefaultDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Default with Label">
              <DefaultWithLabelDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Sizes">
              <SizesDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Default Colors">
              <DefaultColorsDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Placement">
              <PlacementDemo />
            </ChildCard>
          </Grid>
        </Grid>
      </ParentCard>
    </Box>
  );
}
