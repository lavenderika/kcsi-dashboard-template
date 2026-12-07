"use client";

import type { ChangeEvent, ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import {
  Box,
  Breadcrumbs,
  CardContent,
  CardHeader,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import type { RadioProps } from "@mui/material/Radio";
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
        Radio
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
        <Typography color="textPrimary">Radio</Typography>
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
  borderRadius: "50%",
  width: 21,
  height: 21,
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

const BpCheckedIcon = styled(BpIcon)(({ theme }) => ({
  boxShadow: "none",
  "&:before": {
    display: "block",
    width: 21,
    height: 21,
    backgroundImage:
      theme.palette.mode === "dark"
        ? `radial-gradient(${theme.palette.background.paper},${theme.palette.background.paper} 28%,transparent 32%)`
        : "radial-gradient(#fff,#fff 28%,transparent 32%)",
    content: '""',
  },
}));

function CustomRadio(props: RadioProps) {
  const colorKey =
    props.color && props.color !== "default" ? props.color : "primary";

  return (
    <Radio
      disableRipple
      color="default"
      checkedIcon={
        <BpCheckedIcon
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
      <CustomRadio
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        inputProps={{ "aria-label": "primary checkbox" }}
      />
      <CustomRadio
        disabled
        inputProps={{ "aria-label": "disabled checked checkbox" }}
      />
      <CustomRadio
        checked={!checked}
        inputProps={{ "aria-label": "checkbox with default color" }}
      />
    </Box>
  );
}

function ColorWithLabelDemo() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <FormControlLabel
        value="end"
        control={<CustomRadio color="primary" checked />}
        label="Primary"
        labelPlacement="end"
      />
      <FormControlLabel
        value="end"
        control={<CustomRadio color="secondary" checked />}
        label="Secondary"
        labelPlacement="end"
      />
      <FormControlLabel
        value="end"
        control={<CustomRadio color="success" checked />}
        label="Success"
        labelPlacement="end"
      />
      <FormControlLabel
        value="end"
        control={<CustomRadio color="error" checked />}
        label="Danger"
        labelPlacement="end"
      />
      <FormControlLabel
        value="end"
        control={<CustomRadio color="warning" checked />}
        label="Warning"
        labelPlacement="end"
      />
    </Box>
  );
}

function DefaultDemo() {
  const [checked, setChecked] = useState(true);

  return (
    <Box sx={{ textAlign: "center" }}>
      <Radio
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        inputProps={{ "aria-label": "primary checkbox" }}
      />
      <Radio
        disabled
        inputProps={{ "aria-label": "disabled checked checkbox" }}
      />
      <Radio
        color="default"
        inputProps={{ "aria-label": "checkbox with default color" }}
      />
    </Box>
  );
}

function DefaultColorsDemo() {
  const [checked, setChecked] = useState(true);

  return (
    <Box sx={{ textAlign: "center" }}>
      <Radio
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        color="primary"
        inputProps={{ "aria-label": "primary checkbox" }}
      />
      <Radio
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        color="secondary"
        inputProps={{ "aria-label": "primary checkbox" }}
      />
      <Radio
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        inputProps={{ "aria-label": "primary checkbox" }}
        sx={{
          color: (theme) => theme.palette.success.main,
          "&.Mui-checked": {
            color: (theme) => theme.palette.success.main,
          },
        }}
      />
      <Radio
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        inputProps={{ "aria-label": "primary checkbox" }}
        sx={{
          color: (theme) => theme.palette.error.main,
          "&.Mui-checked": {
            color: (theme) => theme.palette.error.main,
          },
        }}
      />
      <Radio
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        inputProps={{ "aria-label": "primary checkbox" }}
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

function SizesDemo() {
  const [selectedValue, setSelectedValue] = useState("a");

  const controlProps = (item: string) => ({
    checked: selectedValue === item,
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      setSelectedValue(event.target.value);
    },
    value: item,
    name: "size-radio-button-demo",
    inputProps: { "aria-label": item },
  });

  return (
    <Box sx={{ textAlign: "center" }}>
      <Radio {...controlProps("a")} size="small" />
      <Radio {...controlProps("b")} />
      <Radio
        {...controlProps("c")}
        sx={{
          "& .MuiSvgIcon-root": {
            fontSize: 28,
          },
        }}
      />
    </Box>
  );
}

function PositionDemo() {
  return (
    <Box sx={{ textAlign: "center" }}>
      <RadioGroup row aria-label="position" name="position" defaultValue="top">
        <FormControlLabel
          value="top"
          control={<CustomRadio />}
          label="Top"
          labelPlacement="top"
        />
        <FormControlLabel
          value="start"
          control={<CustomRadio />}
          label="Start"
          labelPlacement="start"
        />
        <FormControlLabel
          value="bottom"
          control={<CustomRadio />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel value="end" control={<CustomRadio />} label="End" />
      </RadioGroup>
    </Box>
  );
}

export default function RadioApp() {
  return (
    <Box>
      <PageHeader />
      <ParentCard title="Radio">
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Custom">
              <CustomDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Color with Label">
              <ColorWithLabelDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Default">
              <DefaultDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Default Colors">
              <DefaultColorsDemo />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6, sm: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <ChildCard title="Sizes">
              <SizesDemo />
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
