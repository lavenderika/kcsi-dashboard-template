"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import {
  Box,
  Breadcrumbs,
  CardContent,
  CardHeader,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormGroup,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import type { CheckboxProps } from "@mui/material/Checkbox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import Favorite from "@mui/icons-material/Favorite";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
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
        Checkbox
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
        <Typography color="textPrimary">Checkbox</Typography>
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

const BpIcon = styled("span")(({ theme }) => ({
  borderRadius: 3,
  width: 19,
  height: 19,
  marginLeft: "4px",
  boxShadow:
    theme.palette.mode === "dark"
      ? `0 0 0 1px ${theme.palette.grey[200]}`
      : `inset 0 0 0 1px ${theme.palette.grey[300]}`,
  backgroundColor: "transparent",
  ".Mui-focusVisible &": {
    outline:
      theme.palette.mode === "dark"
        ? `0px auto ${theme.palette.grey[200]}`
        : `0px auto ${theme.palette.grey[300]}`,
    outlineOffset: 2,
  },
  "input:hover ~ &": {
    backgroundColor: theme.palette.primary.light,
  },
  "input:disabled ~ &": {
    boxShadow: "none",
    background: theme.palette.grey[100],
  },
}));

const BpCheckedIcon = styled(BpIcon)({
  boxShadow: "none",
  width: 19,
  height: 19,
  "&:before": {
    display: "block",
    width: 19,
    height: 19,
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23fff'/%3E%3C/svg%3E\")",
    content: '""',
  },
});

const BpIndeterminateIcon = styled(BpIcon)({
  boxShadow: "none",
  width: 19,
  height: 19,
  "&:before": {
    display: "block",
    width: 19,
    height: 19,
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M4 8a.5.5 0 01.5-.5h7a.5.5 0 010 1h-7A.5.5 0 014 8z' fill='%23fff'/%3E%3C/svg%3E\")",
    content: '""',
  },
});

function CustomCheckbox(props: CheckboxProps) {
  const colorKey = props.color && props.color !== "default" ? props.color : "primary";

  return (
    <Checkbox
      disableRipple
      color={props.color ? props.color : "default"}
      checkedIcon={
        <BpCheckedIcon
          sx={{
            backgroundColor: `${colorKey}.main`,
          }}
        />
      }
      indeterminateIcon={
        <BpIndeterminateIcon
          sx={{
            backgroundColor: `${colorKey}.main`,
          }}
        />
      }
      icon={<BpIcon />}
      inputProps={{ "aria-label": "Checkbox demo" }}
      {...props}
    />
  );
}

function CustomDemo() {
  const [checked, setChecked] = useState(true);

  return (
    <Box sx={{ textAlign: "center" }}>
      <CustomCheckbox
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        inputProps={{ "aria-label": "primary checkbox" }}
      />
      <CustomCheckbox
        disabled
        checked
        inputProps={{ "aria-label": "disabled checked checkbox" }}
      />
      <CustomCheckbox
        defaultChecked
        indeterminate
        color="secondary"
        inputProps={{ "aria-label": "indeterminate checkbox" }}
      />
      <CustomCheckbox
        defaultChecked
        color="default"
        inputProps={{ "aria-label": "checkbox with default color" }}
      />
    </Box>
  );
}

function ColorsDemo() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <FormControlLabel control={<CustomCheckbox defaultChecked />} label="Primary" />
      <FormControlLabel
        control={
          <CustomCheckbox
            defaultChecked
            color="secondary"
            inputProps={{ "aria-label": "checkbox with default color" }}
          />
        }
        label="Secondary"
      />
      <FormControlLabel
        control={
          <CustomCheckbox
            defaultChecked
            color="success"
            inputProps={{ "aria-label": "checkbox with default color" }}
          />
        }
        label="Success"
      />
      <FormControlLabel
        control={
          <CustomCheckbox
            defaultChecked
            color="warning"
            inputProps={{ "aria-label": "checkbox with default color" }}
          />
        }
        label="Warning"
      />
      <FormControlLabel
        control={
          <CustomCheckbox
            defaultChecked
            color="error"
            inputProps={{ "aria-label": "checkbox with default color" }}
          />
        }
        label="Error"
      />
    </Box>
  );
}

function DefaultDemo() {
  const [checked, setChecked] = useState(true);

  return (
    <Box sx={{ textAlign: "center" }}>
      <Checkbox
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        inputProps={{ "aria-label": "primary checkbox" }}
      />
      <Checkbox
        disabled
        checked
        inputProps={{ "aria-label": "disabled checked checkbox" }}
      />
      <Checkbox
        defaultChecked
        indeterminate
        inputProps={{ "aria-label": "indeterminate checkbox" }}
      />
      <Checkbox
        defaultChecked
        color="default"
        inputProps={{ "aria-label": "checkbox with default color" }}
      />
    </Box>
  );
}

function DefaultColorsDemo() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <Checkbox
        defaultChecked
        color="primary"
        inputProps={{ "aria-label": "checkbox with default color" }}
      />
      <Checkbox
        defaultChecked
        color="secondary"
        inputProps={{ "aria-label": "checkbox with default color" }}
      />
      <Checkbox
        defaultChecked
        sx={{
          color: (theme) => theme.palette.success.main,
          "&.Mui-checked": {
            color: (theme) => theme.palette.success.main,
          },
        }}
      />
      <Checkbox
        defaultChecked
        sx={{
          color: (theme) => theme.palette.error.main,
          "&.Mui-checked": {
            color: (theme) => theme.palette.error.main,
          },
        }}
      />
      <Checkbox
        defaultChecked
        sx={{
          color: (theme) => theme.palette.warning.main,
          "&.Mui-checked": {
            color: (theme) => theme.palette.warning.main,
          },
        }}
      />
    </Box>
  );
}

function SizesCustomIconDemo() {
  return (
    <FormGroup
      row
      sx={{
        display: "flex",
        justifyContent: "center",
      }}
    >
      <FormControlLabel
        control={
          <Checkbox
            color="primary"
            icon={<CheckBoxOutlineBlankIcon />}
            checkedIcon={<CheckBoxIcon />}
            name="checkednormal"
          />
        }
        label="Normal Size"
      />
      <FormControlLabel
        control={
          <Checkbox
            color="secondary"
            icon={<CheckBoxOutlineBlankIcon fontSize="small" />}
            checkedIcon={<CheckBoxIcon fontSize="small" />}
            name="checkedsmall"
          />
        }
        label="Small size"
      />
      <FormControlLabel
        control={
          <Checkbox
            color="error"
            icon={<FavoriteBorder />}
            checkedIcon={<Favorite />}
            name="checkedH"
          />
        }
        label="Heart"
      />
    </FormGroup>
  );
}

function PositionDemo() {
  return (
    <FormControl
      component="fieldset"
      sx={{
        display: "flex",
        justifyContent: "center",
      }}
    >
      <FormGroup
        aria-label="position"
        row
        sx={{
          justifyContent: "center",
        }}
      >
        <FormControlLabel
          value="top"
          control={<CustomCheckbox color="primary" />}
          label="Top"
          labelPlacement="top"
        />
        <FormControlLabel
          value="start"
          control={<CustomCheckbox color="primary" />}
          label="Start"
          labelPlacement="start"
        />
        <FormControlLabel
          value="bottom"
          control={<CustomCheckbox color="primary" />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel
          value="end"
          control={<CustomCheckbox color="primary" />}
          label="End"
          labelPlacement="end"
        />
      </FormGroup>
    </FormControl>
  );
}

export default function CheckboxApp() {
  return (
    <Box>
      <PageHeader />
      <ParentCard title="Checkbox">
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Custom">
              <CustomDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Colors">
              <ColorsDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Default">
              <DefaultDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Default with Colors">
              <DefaultColorsDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Sizes & Custom Icon">
              <SizesCustomIconDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Position">
              <PositionDemo />
            </ChildCard>
          </Grid>
        </Grid>
      </ParentCard>
    </Box>
  );
}
