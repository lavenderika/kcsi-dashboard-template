"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  Box,
  Breadcrumbs,
  Button,
  ButtonGroup,
  CardContent,
  CardHeader,
  Divider,
  Fab,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";
import {
  IconAlignCenter,
  IconAlignLeft,
  IconAlignRight,
  IconBell,
  IconCircle,
  IconClipboard,
  IconCode,
  IconPlayerPlay,
  IconPlayerSkipBack,
  IconPlayerSkipForward,
  IconPlus,
  IconSend,
  IconTrash,
} from "@tabler/icons-react";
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
        Button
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
        <Typography color="textPrimary">Button</Typography>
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

const softBgMap: Record<string, string> = {
  primary: "primary.light",
  secondary: "#e7ecf0",
  error: "#ffede9",
  warning: "#fff6ea",
  success: "#dffff3",
};

const softMainMap: Record<string, string> = {
  primary: "primary.main",
  secondary: "#707a82",
  error: "#fb977d",
  warning: "#f8c076",
  success: "#4bd08b",
};

function SoftTextButton({
  color = "primary",
  children,
  sx,
  ...rest
}: React.ComponentProps<typeof Button>) {
  const key = typeof color === "string" ? color : "primary";
  const bg = softBgMap[key] ?? softBgMap.primary;
  const main = softMainMap[key] ?? softMainMap.primary;

  return (
    <Button
      color={color}
      sx={[
        {
          bgcolor: bg,
          "&:hover": {
            bgcolor: main,
            color: "#fff",
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...rest}
    >
      {children}
    </Button>
  );
}

function SoftOutlinedButton({
  color = "primary",
  children,
  sx,
  ...rest
}: React.ComponentProps<typeof Button>) {
  const key = typeof color === "string" ? color : "primary";
  const main = softMainMap[key] ?? softMainMap.primary;

  return (
    <Button
      variant="outlined"
      color={color}
      sx={[
        {
          borderColor: `${main}80`,
          "&:hover": {
            bgcolor: main,
            color: "#fff",
            borderColor: main,
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...rest}
    >
      {children}
    </Button>
  );
}

function DefaultButtons() {
  return (
    <Stack spacing={1} direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "center" }}>
      <Button variant="contained" color="primary">
        Primary
      </Button>
      <Button variant="contained" color="secondary">
        Secondary
      </Button>
      <Button disabled>Disabled</Button>
      <Button href="#text-buttons" variant="contained" color="primary">
        Link
      </Button>
    </Stack>
  );
}

function ColorButtons() {
  return (
    <Stack spacing={1} direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "center" }}>
      <Button variant="contained" color="primary">
        Primary
      </Button>
      <Button variant="contained" color="secondary">
        Secondary
      </Button>
      <Button variant="contained" color="error">
        Error
      </Button>
      <Button variant="contained" color="warning">
        Warning
      </Button>
      <Button variant="contained" color="success">
        Success
      </Button>
    </Stack>
  );
}

function LoadingButtons() {
  return (
    <Stack spacing={1} direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "center" }}>
      <LoadingButton loading loadingIndicator="Loading…" variant="contained" color="error" startIcon={<IconTrash size={18} />}
      >
        Left Icon
      </LoadingButton>
      <LoadingButton loading variant="contained" color="secondary" endIcon={<IconTrash size={18} />}
      >
        Right Icon
      </LoadingButton>
    </Stack>
  );
}

function SizeButtons() {
  return (
    <Stack spacing={1} direction={{ xs: "column", sm: "row" }} sx={{ alignItems: "center", justifyContent: "center" }}>
      <Button variant="contained" size="small">
        Small
      </Button>
      <Button variant="contained" size="medium">
        Medium
      </Button>
      <Button variant="contained" size="large">
        Large
      </Button>
    </Stack>
  );
}

function OutlinedButtons() {
  return (
    <Stack spacing={1} direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "center" }}>
      <SoftOutlinedButton color="primary">Primary</SoftOutlinedButton>
      <SoftOutlinedButton color="secondary">Secondary</SoftOutlinedButton>
      <SoftOutlinedButton color="error">Error</SoftOutlinedButton>
      <SoftOutlinedButton color="warning">Warning</SoftOutlinedButton>
      <SoftOutlinedButton color="success">Success</SoftOutlinedButton>
    </Stack>
  );
}

function OutlinedIconButtons() {
  return (
    <Stack spacing={1} direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "center" }}>
      <SoftOutlinedButton color="error" startIcon={<IconTrash size={18} />}>
        Left Icon
      </SoftOutlinedButton>
      <SoftOutlinedButton color="secondary" endIcon={<IconSend size={18} />}>
        Right Icon
      </SoftOutlinedButton>
    </Stack>
  );
}

function OutlineSizeButtons() {
  return (
    <Stack spacing={1} direction={{ xs: "column", sm: "row" }} sx={{ alignItems: "center", justifyContent: "center" }}>
      <SoftOutlinedButton size="small">Small</SoftOutlinedButton>
      <SoftOutlinedButton size="medium">Medium</SoftOutlinedButton>
      <SoftOutlinedButton size="large">Large</SoftOutlinedButton>
    </Stack>
  );
}

function TextButtons() {
  return (
    <Stack spacing={1} direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "center" }}>
      <SoftTextButton color="primary">Primary</SoftTextButton>
      <SoftTextButton color="secondary">Secondary</SoftTextButton>
      <Button disabled>Disabled</Button>
      <SoftTextButton href="#text-buttons" color="primary">
        Link
      </SoftTextButton>
    </Stack>
  );
}

function TextColorButtons() {
  return (
    <Stack spacing={1} direction={{ xs: "column", sm: "row" }} sx={{ justifyContent: "center" }}>
      <SoftTextButton color="primary">Primary</SoftTextButton>
      <SoftTextButton color="secondary">Secondary</SoftTextButton>
      <SoftTextButton color="error">Error</SoftTextButton>
      <SoftTextButton color="warning">Warning</SoftTextButton>
      <SoftTextButton color="success">Success</SoftTextButton>
    </Stack>
  );
}

function TextIconButtons() {
  return (
    <Stack spacing={1} direction="row" sx={{ justifyContent: "center" }}>
      <SoftTextButton color="error" startIcon={<IconTrash size={18} />}>
        Left Icon
      </SoftTextButton>
      <SoftTextButton color="secondary" endIcon={<IconSend size={18} />}>
        Right Icon
      </SoftTextButton>
    </Stack>
  );
}

function TextSizeButtons() {
  return (
    <Stack spacing={1} direction="row" sx={{ alignItems: "center", justifyContent: "center" }}>
      <SoftTextButton size="small" color="primary">
        Small
      </SoftTextButton>
      <SoftTextButton size="medium" color="primary">
        Medium
      </SoftTextButton>
      <SoftTextButton size="large" color="primary">
        Large
      </SoftTextButton>
    </Stack>
  );
}

function IconColorButtons() {
  return (
    <Stack spacing={1} direction="row" sx={{ justifyContent: "center" }}>
      <Tooltip title="Bell">
        <IconButton color="primary" aria-label="primary-bell">
          <IconBell size={18} />
        </IconButton>
      </Tooltip>
      <Tooltip title="Bell">
        <IconButton color="secondary" aria-label="secondary-bell">
          <IconBell size={18} />
        </IconButton>
      </Tooltip>
      <Tooltip title="Bell">
        <IconButton color="error" aria-label="error-bell">
          <IconBell size={18} />
        </IconButton>
      </Tooltip>
      <Tooltip title="Bell">
        <IconButton color="warning" aria-label="warning-bell">
          <IconBell size={18} />
        </IconButton>
      </Tooltip>
      <Tooltip title="Bell">
        <IconButton color="success" aria-label="success-bell">
          <IconBell size={18} />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}

function IconSizeButtons() {
  return (
    <Stack spacing={1} direction="row" sx={{ justifyContent: "center" }}>
      <Tooltip title="Bell">
        <IconButton aria-label="small-bell">
          <IconBell size={16} />
        </IconButton>
      </Tooltip>
      <Tooltip title="Bell">
        <IconButton size="medium" aria-label="medium-bell">
          <IconBell size={19} />
        </IconButton>
      </Tooltip>
      <Tooltip title="Bell">
        <IconButton aria-label="large-bell">
          <IconBell size={21} />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}

function FabButtons() {
  return (
    <Stack spacing={1} direction="row" sx={{ justifyContent: "center" }}>
      <Tooltip title="Send">
        <Fab color="primary" aria-label="send">
          <IconSend size={20} />
        </Fab>
      </Tooltip>
      <Tooltip title="Add">
        <Fab color="secondary" aria-label="plus">
          <IconPlus size={20} />
        </Fab>
      </Tooltip>
      <Fab disabled aria-label="clipboard">
        <IconClipboard size={20} />
      </Fab>
    </Stack>
  );
}

function FabColorButtons() {
  return (
    <Stack spacing={1} direction={{ xs: "column", sm: "row" }} sx={{ alignItems: "center", justifyContent: "center" }}>
      <Tooltip title="Send">
        <Fab color="primary" aria-label="send">
          <IconSend size={20} />
        </Fab>
      </Tooltip>
      <Tooltip title="Send">
        <Fab color="secondary" aria-label="send">
          <IconSend size={20} />
        </Fab>
      </Tooltip>
      <Tooltip title="Send">
        <Fab color="warning" aria-label="send">
          <IconSend size={20} />
        </Fab>
      </Tooltip>
      <Tooltip title="Send">
        <Fab color="error" aria-label="send">
          <IconSend size={20} />
        </Fab>
      </Tooltip>
      <Tooltip title="Send">
        <Fab color="success" aria-label="send">
          <IconSend size={20} />
        </Fab>
      </Tooltip>
    </Stack>
  );
}

function FabSizeButtons() {
  return (
    <Stack spacing={1} direction="row" sx={{ justifyContent: "center" }}>
      <Tooltip title="Bell">
        <Fab size="small" color="primary" aria-label="small-bell">
          <IconBell size={16} />
        </Fab>
      </Tooltip>
      <Tooltip title="Bell">
        <Fab size="medium" color="secondary" aria-label="medium-bell">
          <IconBell size={18} />
        </Fab>
      </Tooltip>
      <Tooltip title="Bell">
        <Fab size="large" color="warning" aria-label="large-bell">
          <IconBell size={20} />
        </Fab>
      </Tooltip>
    </Stack>
  );
}

function ButtonGroupDefault() {
  return (
    <Stack spacing={1}>
      <ButtonGroup variant="outlined" aria-label="outlined button group">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup
        variant="contained"
        aria-label="outlined primary button group"
      >
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup variant="text" aria-label="text button group">
        <SoftTextButton color="primary">One</SoftTextButton>
        <SoftTextButton color="primary">Two</SoftTextButton>
        <SoftTextButton color="primary">Three</SoftTextButton>
      </ButtonGroup>
    </Stack>
  );
}

function ButtonGroupSizes() {
  return (
    <Stack spacing={1} sx={{ justifyContent: "center" }}>
      <ButtonGroup
        size="small"
        variant="outlined"
        aria-label="outlined primary button group"
      >
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup variant="outlined" aria-label="outlined button group">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup
        size="large"
        variant="outlined"
        aria-label="text button group"
      >
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
    </Stack>
  );
}

function ButtonGroupVertical() {
  return (
    <Stack spacing={1} direction="row">
      <ButtonGroup
        orientation="vertical"
        variant="contained"
        aria-label="outlined primary button group"
      >
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup
        orientation="vertical"
        variant="outlined"
        aria-label="outlined button group"
      >
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup
        orientation="vertical"
        variant="text"
        aria-label="text button group"
      >
        <SoftTextButton color="primary">One</SoftTextButton>
        <SoftTextButton color="primary">Two</SoftTextButton>
        <SoftTextButton color="primary">Three</SoftTextButton>
      </ButtonGroup>
    </Stack>
  );
}

function ButtonGroupText() {
  return (
    <Stack spacing={1} direction="column" sx={{ justifyContent: "center" }}>
      <ButtonGroup variant="text" aria-label="text button group">
        <SoftTextButton color="primary">One</SoftTextButton>
        <SoftTextButton color="primary">Two</SoftTextButton>
        <SoftTextButton color="primary">Three</SoftTextButton>
      </ButtonGroup>
      <ButtonGroup
        color="secondary"
        variant="text"
        aria-label="text button group"
      >
        <SoftTextButton color="secondary">One</SoftTextButton>
        <SoftTextButton color="secondary">Two</SoftTextButton>
        <SoftTextButton color="secondary">Three</SoftTextButton>
      </ButtonGroup>
      <ButtonGroup color="error" variant="text" aria-label="text button group">
        <SoftTextButton color="error">One</SoftTextButton>
        <SoftTextButton color="error">Two</SoftTextButton>
        <SoftTextButton color="error">Three</SoftTextButton>
      </ButtonGroup>
    </Stack>
  );
}

function ButtonGroupColor() {
  return (
    <Stack spacing={2} direction={{ xs: "column", sm: "row", lg: "column" }} sx={{ justifyContent: "center" }}>
      <Stack
        spacing={1}
        direction={{ xs: "column", sm: "column", lg: "row" }}
      >
        <ButtonGroup
          variant="contained"
          aria-label="outlined primary button group"
        >
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
        <ButtonGroup
          variant="contained"
          color="secondary"
          aria-label="outlined primary button group"
        >
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
        <ButtonGroup
          variant="contained"
          color="error"
          aria-label="outlined primary button group"
        >
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
        <ButtonGroup
          color="success"
          variant="contained"
          aria-label="outlined primary button group"
        >
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
      </Stack>
      <Stack
        spacing={1}
        direction={{ xs: "column", sm: "column", lg: "row" }}
      >
        {(
          [
            "primary",
            "secondary",
            "warning",
            "error",
            "success",
          ] as const
        ).map((color) => (
          <ButtonGroup
            key={color}
            variant="outlined"
            color={color === "primary" ? undefined : color}
            aria-label="outlined button group"
          >
            <Button>
              <IconPlayerSkipBack size={18} />
            </Button>
            <Button>
              <IconPlayerPlay size={18} />
            </Button>
            <Button>
              <IconPlayerSkipForward size={18} />
            </Button>
          </ButtonGroup>
        ))}
      </Stack>
      <Stack
        spacing={1}
        direction={{ xs: "column", sm: "column", lg: "row" }}
      >
        {(
          [
            "primary",
            "secondary",
            "warning",
            "error",
            "success",
          ] as const
        ).map((color) => (
          <ButtonGroup
            key={color}
            color={color === "primary" ? undefined : color}
            variant="text"
            aria-label="text button group"
          >
            <SoftTextButton color={color}>
              <IconAlignLeft size={18} />
            </SoftTextButton>
            <SoftTextButton color={color}>
              <IconAlignCenter size={18} />
            </SoftTextButton>
            <SoftTextButton color={color}>
              <IconAlignRight size={18} />
            </SoftTextButton>
          </ButtonGroup>
        ))}
      </Stack>
    </Stack>
  );
}

const buttonCards: { title: string; node: ReactNode }[] = [
  { title: "Default", node: <DefaultButtons /> },
  { title: "Colors", node: <ColorButtons /> },
  { title: "Loading Buttons", node: <LoadingButtons /> },
  { title: "Sizes", node: <SizeButtons /> },
  { title: "Outlined", node: <OutlinedButtons /> },
  { title: "Outlined Icon", node: <OutlinedIconButtons /> },
  { title: "Outline Size", node: <OutlineSizeButtons /> },
  { title: "Text", node: <TextButtons /> },
  { title: "Text Color", node: <TextColorButtons /> },
  { title: "Text Icon", node: <TextIconButtons /> },
  { title: "Text Sizes", node: <TextSizeButtons /> },
  { title: "Icon Color", node: <IconColorButtons /> },
  { title: "Icon Sizes", node: <IconSizeButtons /> },
  { title: "FAB", node: <FabButtons /> },
  { title: "FAB Color", node: <FabColorButtons /> },
  { title: "FAB Size", node: <FabSizeButtons /> },
];

export default function ButtonsApp() {
  return (
    <Box>
      <PageHeader />
      <ParentCard title="Buttons">
        <Grid container spacing={3}>
          {buttonCards.map((card) => (
            <Grid key={card.title} size={{ xs: 12, lg: 6 }} sx={{ alignItems: "stretch", display: "flex" }}>
              <ChildCard title={card.title}>{card.node}</ChildCard>
            </Grid>
          ))}
        </Grid>
      </ParentCard>

      <ParentCard title="Button Group">
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 6 }} sx={{ alignItems: "stretch", display: "flex" }}>
            <ChildCard title="Default">
              <ButtonGroupDefault />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6 }} sx={{ alignItems: "stretch", display: "flex" }}>
            <ChildCard title="Sizes">
              <ButtonGroupSizes />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6 }} sx={{ alignItems: "stretch", display: "flex" }}>
            <ChildCard title="Verical">
              <ButtonGroupVertical />
            </ChildCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 6 }} sx={{ alignItems: "stretch", display: "flex" }}>
            <ChildCard title="Text">
              <ButtonGroupText />
            </ChildCard>
          </Grid>
          <Grid size={12} sx={{ alignItems: "stretch", display: "flex" }}>
            <ChildCard title="Color">
              <ButtonGroupColor />
            </ChildCard>
          </Grid>
        </Grid>
      </ParentCard>
    </Box>
  );
}
