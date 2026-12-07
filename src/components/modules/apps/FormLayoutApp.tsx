"use client";

import type { ReactNode } from "react";
import {
  Box,
  Button,
  FormHelperText,
  Grid,
  InputAdornment,
  Stack,
  Typography,
} from "@mui/material";
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";
import { KcsiChildCard, KcsiPageHeader } from "./KcsiChrome";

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

function OrdinaryForm() {
  return (
    <Stack spacing={2.5}>
      <Box>
        <FieldLabel>Name</FieldLabel>
        <CustomTextField fullWidth placeholder="John Deo" />
      </Box>
      <Box>
        <FieldLabel>Company</FieldLabel>
        <CustomTextField fullWidth placeholder="ACME Inc." />
      </Box>
      <Box>
        <FieldLabel>Email</FieldLabel>
        <CustomTextField fullWidth type="email" placeholder="john.deo" />
      </Box>
      <Box>
        <FieldLabel>Phone No</FieldLabel>
        <CustomTextField fullWidth placeholder="412 2150 451" />
      </Box>
      <Box>
        <FieldLabel>Message</FieldLabel>
        <CustomTextField
          fullWidth
          multiline
          rows={4}
          placeholder="Hi, Do you have a moment to talk Joe?"
        />
      </Box>
      <Box>
        <Button variant="contained" color="primary">
          Submit
        </Button>
      </Box>
    </Stack>
  );
}

function DefaultForm() {
  return (
    <Stack spacing={2.5}>
      <Box>
        <FieldLabel>Name</FieldLabel>
        <CustomTextField fullWidth placeholder="Enter your name" />
      </Box>
      <Box>
        <FieldLabel>Company</FieldLabel>
        <CustomTextField fullWidth placeholder="Enter company name" />
      </Box>
      <Box>
        <FieldLabel>Email</FieldLabel>
        <CustomTextField fullWidth type="email" placeholder="Enter email address" />
      </Box>
      <Box>
        <FieldLabel>Phone No</FieldLabel>
        <CustomTextField fullWidth placeholder="Enter phone number" />
      </Box>
      <Box>
        <FieldLabel>Message</FieldLabel>
        <CustomTextField
          fullWidth
          multiline
          rows={4}
          placeholder="Enter your message"
        />
      </Box>
      <Box>
        <Button variant="contained" color="primary">
          Submit
        </Button>
      </Box>
    </Stack>
  );
}

function InputVariants() {
  const variants: { label: string; type: string; placeholder: string }[] = [
    { label: "Text", type: "text", placeholder: "Type here" },
    { label: "Email", type: "email", placeholder: "name@example.com" },
    { label: "Password", type: "password", placeholder: "••••••••" },
    { label: "Number", type: "number", placeholder: "123" },
    { label: "Search", type: "search", placeholder: "Search…" },
    { label: "Tel", type: "tel", placeholder: "+1 234 567 890" },
    { label: "URL", type: "url", placeholder: "https://example.com" },
    { label: "Date", type: "date", placeholder: "" },
  ];

  return (
    <Grid container spacing={3}>
      {variants.map((v) => (
        <Grid key={v.label} size={{ xs: 12, md: 6 }}>
          <FieldLabel>{v.label}</FieldLabel>
          <CustomTextField
            fullWidth
            type={v.type}
            placeholder={v.placeholder || undefined}
            slotProps={
              v.type === "date"
                ? { inputLabel: { shrink: true } }
                : undefined
            }
          />
        </Grid>
      ))}
    </Grid>
  );
}

function DefaultInputs() {
  return (
    <Stack spacing={2.5}>
      <Box>
        <FieldLabel>Name</FieldLabel>
        <CustomTextField fullWidth placeholder="John Deo" helperText="Helper text" />
      </Box>
      <Box>
        <FieldLabel>Email</FieldLabel>
        <CustomTextField
          fullWidth
          type="email"
          placeholder="john.deo@example.com"
          helperText="We'll never share your email."
        />
      </Box>
      <Box>
        <FieldLabel>Password</FieldLabel>
        <CustomTextField
          fullWidth
          type="password"
          placeholder="Enter password"
          helperText="Use 8 or more characters."
        />
      </Box>
    </Stack>
  );
}

function InputGroups() {
  return (
    <Stack spacing={2.5}>
      <Box>
        <FieldLabel>Username</FieldLabel>
        <CustomTextField
          fullWidth
          placeholder="username"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">@</InputAdornment>
              ),
            },
          }}
        />
      </Box>
      <Box>
        <FieldLabel>Website</FieldLabel>
        <CustomTextField
          fullWidth
          placeholder="example"
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">.com</InputAdornment>
              ),
            },
          }}
        />
      </Box>
      <Box>
        <FieldLabel>Amount</FieldLabel>
        <CustomTextField
          fullWidth
          placeholder="0"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">$</InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">.00</InputAdornment>
              ),
            },
          }}
        />
      </Box>
    </Stack>
  );
}

function InputStates() {
  return (
    <Stack spacing={2.5}>
      <Box>
        <FieldLabel>Error</FieldLabel>
        <CustomTextField
          fullWidth
          error
          defaultValue="Incorrect value"
          helperText="This field has an error."
        />
      </Box>
      <Box>
        <FieldLabel>Warning</FieldLabel>
        <CustomTextField
          fullWidth
          defaultValue="Check this value"
          sx={{
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "warning.main" },
            },
          }}
        />
        <FormHelperText sx={{ color: "warning.main", mx: 1.75 }}>
          This looks unusual — please confirm.
        </FormHelperText>
      </Box>
      <Box>
        <FieldLabel>Success</FieldLabel>
        <CustomTextField
          fullWidth
          defaultValue="Looks good"
          sx={{
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "success.main" },
            },
          }}
        />
        <FormHelperText sx={{ color: "success.main", mx: 1.75 }}>
          Success! Field validated.
        </FormHelperText>
      </Box>
    </Stack>
  );
}

function DisabledAndReadonly() {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 6 }}>
        <KcsiChildCard title="Disabled Inputs">
          <Stack spacing={2.5}>
            <Box>
              <FieldLabel>Name</FieldLabel>
              <CustomTextField fullWidth disabled placeholder="Disabled name" />
            </Box>
            <Box>
              <FieldLabel>Email</FieldLabel>
              <CustomTextField
                fullWidth
                disabled
                placeholder="disabled@example.com"
              />
            </Box>
            <Box>
              <FieldLabel>Message</FieldLabel>
              <CustomTextField
                fullWidth
                disabled
                multiline
                rows={3}
                placeholder="Disabled message"
              />
            </Box>
          </Stack>
        </KcsiChildCard>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <KcsiChildCard title="Readonly Inputs">
          <Stack spacing={2.5}>
            <Box>
              <FieldLabel>Name</FieldLabel>
              <CustomTextField
                fullWidth
                slotProps={{ input: { readOnly: true } }}
                defaultValue="John Deo"
              />
            </Box>
            <Box>
              <FieldLabel>Email</FieldLabel>
              <CustomTextField
                fullWidth
                slotProps={{ input: { readOnly: true } }}
                defaultValue="john.deo@example.com"
              />
            </Box>
            <Box>
              <FieldLabel>Message</FieldLabel>
              <CustomTextField
                fullWidth
                multiline
                rows={3}
                slotProps={{ input: { readOnly: true } }}
                defaultValue="This message is read-only."
              />
            </Box>
          </Stack>
        </KcsiChildCard>
      </Grid>
    </Grid>
  );
}

export default function FormLayoutApp() {
  return (
    <Box>
      <KcsiPageHeader title="Form Layouts" />
      <Stack spacing={3}>
        <KcsiChildCard title="Ordinary Form">
          <OrdinaryForm />
        </KcsiChildCard>
        <KcsiChildCard title="Default Form">
          <DefaultForm />
        </KcsiChildCard>
        <KcsiChildCard title="Input Variants">
          <InputVariants />
        </KcsiChildCard>
        <KcsiChildCard title="Default Inputs">
          <DefaultInputs />
        </KcsiChildCard>
        <KcsiChildCard title="Input Groups">
          <InputGroups />
        </KcsiChildCard>
        <KcsiChildCard title="Input States">
          <InputStates />
        </KcsiChildCard>
        <DisabledAndReadonly />
      </Stack>
    </Box>
  );
}
