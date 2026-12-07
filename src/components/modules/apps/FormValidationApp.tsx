"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Grid,
  MenuItem,
  Radio,
  RadioGroup,
  Stack,
  Typography,
} from "@mui/material";
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";
import BlankCard from "@/components/shared/BlankCard";
import AppLogo from "@/components/shared/AppLogo";
import {
  KcsiChildCard,
  KcsiPageHeader,
} from "./KcsiChrome";

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <Typography
      variant="subtitle1"
      component="label"
      sx={{ display: "block", mb: 1, fontWeight: 600 }}
    >
      {children}
    </Typography>
  );
}

function BrandHeader() {
  return (
    <Box sx={{ mb: 3 }}>
      <AppLogo variant="icon" height={44} href={false} />
    </Box>
  );
}

function AuthCard({ children }: { children: ReactNode }) {
  return (
    <BlankCard
      sx={{
        width: "100%",
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
      }}
    >
      <Box sx={{ p: "30px" }}>{children}</Box>
    </BlankCard>
  );
}

function RememberForgotRow() {
  return (
    <Stack
      direction="row"
      sx={{
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 1,
      }}
    >
      <FormControlLabel
        control={<Checkbox defaultChecked color="primary" />}
        label="Remember this Device"
      />
      <Typography
        component={Link}
        href="#"
        color="primary"
        sx={{ textDecoration: "none", fontWeight: 500, fontSize: "0.875rem" }}
      >
        Forgot Password ?
      </Typography>
    </Stack>
  );
}

function SignUpCard() {
  return (
    <AuthCard>
      <BrandHeader />
      <Stack spacing={2.5}>
        <Box>
          <FieldLabel>Name</FieldLabel>
          <CustomTextField fullWidth placeholder="Enter your name" />
        </Box>
        <Box>
          <FieldLabel>Email</FieldLabel>
          <CustomTextField fullWidth type="email" placeholder="Enter email address" />
        </Box>
        <Box>
          <FieldLabel>Password</FieldLabel>
          <CustomTextField fullWidth type="password" placeholder="Enter password" />
        </Box>
        <Box>
          <FieldLabel>Confirm Password</FieldLabel>
          <CustomTextField fullWidth type="password" placeholder="Confirm password" />
        </Box>
        <RememberForgotRow />
        <Box>
          <Button variant="contained" color="primary">
            Sign Up
          </Button>
        </Box>
      </Stack>
    </AuthCard>
  );
}

function SignInCard() {
  return (
    <AuthCard>
      <BrandHeader />
      <Stack spacing={2.5}>
        <Box>
          <FieldLabel>Email Address</FieldLabel>
          <CustomTextField fullWidth type="email" placeholder="Enter email address" />
        </Box>
        <Box>
          <FieldLabel>Password</FieldLabel>
          <CustomTextField fullWidth type="password" placeholder="Enter password" />
        </Box>
        <RememberForgotRow />
        <Box>
          <Button variant="contained" color="primary">
            Sign In
          </Button>
        </Box>
      </Stack>
    </AuthCard>
  );
}

function OnLeaveCard() {
  return (
    <KcsiChildCard title="On Leave">
      <Stack spacing={2.5}>
        <Box>
          <FieldLabel>Email Address</FieldLabel>
          <CustomTextField fullWidth type="email" placeholder="Enter email" />
        </Box>
        <Box>
          <FieldLabel>Password</FieldLabel>
          <CustomTextField fullWidth type="password" placeholder="Enter password" />
        </Box>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button variant="contained" color="primary">
            Submit
          </Button>
        </Box>
      </Stack>
    </KcsiChildCard>
  );
}

function SelectCard() {
  return (
    <KcsiChildCard title="Select">
      <Stack spacing={2.5}>
        <Box>
          <FieldLabel>Age</FieldLabel>
          <CustomTextField select fullWidth defaultValue="">
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={10}>Ten</MenuItem>
            <MenuItem value={20}>Twenty</MenuItem>
            <MenuItem value={30}>Thirty</MenuItem>
          </CustomTextField>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button variant="contained" color="primary">
            Submit
          </Button>
        </Box>
      </Stack>
    </KcsiChildCard>
  );
}

function RadioCard() {
  const [value, setValue] = useState("primary");

  return (
    <KcsiChildCard title="Radio">
      <Stack spacing={2.5}>
        <RadioGroup
          row
          value={value}
          onChange={(e) => setValue(e.target.value)}
        >
          <FormControlLabel
            value="primary"
            control={<Radio color="primary" />}
            label="Primary"
          />
          <FormControlLabel
            value="error"
            control={<Radio color="error" />}
            label="Error"
          />
          <FormControlLabel
            value="secondary"
            control={<Radio color="secondary" />}
            label="Secondary"
          />
        </RadioGroup>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button variant="contained" color="primary">
            Submit
          </Button>
        </Box>
      </Stack>
    </KcsiChildCard>
  );
}

function CheckboxesCard() {
  return (
    <KcsiChildCard title="Checkboxes">
      <Stack spacing={2.5}>
        <FormGroup row>
          <FormControlLabel control={<Checkbox />} label="" />
          <FormControlLabel control={<Checkbox />} label="" />
          <FormControlLabel control={<Checkbox />} label="" />
        </FormGroup>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button variant="contained" color="primary">
            Submit
          </Button>
        </Box>
      </Stack>
    </KcsiChildCard>
  );
}

export default function FormValidationApp() {
  return (
    <Box>
      <KcsiPageHeader title="Form Validation" />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
          <SignUpCard />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
          <SignInCard />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
          <OnLeaveCard />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
          <SelectCard />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
          <RadioCard />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
          <CheckboxesCard />
        </Grid>
      </Grid>
    </Box>
  );
}
