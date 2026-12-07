"use client";

import type { ReactNode } from "react";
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
  Typography,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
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
        Date Picker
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
        <Typography color="textPrimary">Date Time</Typography>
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

const pickerFieldSx = {
  width: "100%",
  "& .MuiOutlinedInput-root": {
    borderRadius: "18px",
  },
  "& .MuiFormHelperText-root": {
    display: "none",
  },
  "& .MuiSvgIcon-root": {
    width: 18,
    height: 18,
  },
};

function BasicDateTime() {
  const [value, setValue] = useState<Date | null>(
    new Date(2018, 0, 1, 7, 0)
  );

  return (
    <DateTimePicker
      value={value}
      onChange={(newValue) => setValue(newValue)}
      slotProps={{
        textField: {
          fullWidth: true,
          sx: pickerFieldSx,
        },
        openPickerButton: { sx: { display: "none" } },
      }}
    />
  );
}

function DifferentDesignDateTime() {
  const [value, setValue] = useState<Date | null>(new Date());

  return (
    <DateTimePicker
      value={value}
      onChange={(newValue) => setValue(newValue)}
      slots={{
        openPickerIcon: CalendarTodayIcon,
      }}
      slotProps={{
        textField: {
          fullWidth: true,
          sx: pickerFieldSx,
        },
      }}
    />
  );
}

function TimepickerDemo() {
  const [value, setValue] = useState<Date | null>(new Date());

  return (
    <TimePicker
      value={value}
      onChange={(newValue) => setValue(newValue)}
      slots={{
        openPickerIcon: AccessTimeIcon,
      }}
      slotProps={{
        textField: {
          fullWidth: true,
          sx: pickerFieldSx,
        },
      }}
    />
  );
}

export default function DateTimeApp() {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box>
        <PageHeader />
        <ParentCard title="Date Time">
          <Grid container spacing={3}>
            <Grid
              size={{ xs: 12, lg: 6, sm: 6 }}
                sx={{ display: "flex", alignItems: "stretch" }}
            >
              <ChildCard title="Basic">
                <BasicDateTime />
              </ChildCard>
            </Grid>
            <Grid
              size={{ xs: 12, lg: 6, sm: 6 }}
                sx={{ display: "flex", alignItems: "stretch" }}
            >
              <ChildCard title="Different Design">
                <DifferentDesignDateTime />
              </ChildCard>
            </Grid>
            <Grid
              size={{ xs: 12, lg: 6, sm: 6 }}
                sx={{ display: "flex", alignItems: "stretch" }}
            >
              <ChildCard title="Timepicker">
                <TimepickerDemo />
              </ChildCard>
            </Grid>
          </Grid>
        </ParentCard>
      </Box>
    </LocalizationProvider>
  );
}
