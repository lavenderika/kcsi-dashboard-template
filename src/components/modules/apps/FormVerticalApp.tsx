"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  IconBuilding,
  IconCalendar,
  IconChevronDown,
  IconEye,
  IconEyeOff,
  IconMail,
  IconMessage,
  IconPhone,
  IconUser,
} from "@tabler/icons-react";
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

function EmailWithSuffix({
  placeholder = "john.deo",
  startIcon,
}: {
  placeholder?: string;
  startIcon?: ReactNode;
}) {
  return (
    <CustomTextField
      fullWidth
      placeholder={placeholder}
      slotProps={{
        input: {
          startAdornment: startIcon ? (
            <InputAdornment position="start">{startIcon}</InputAdornment>
          ) : undefined,
          endAdornment: (
            <InputAdornment position="end">@example.com</InputAdornment>
          ),
        },
      }}
    />
  );
}

function PasswordField({ placeholder = "john.deo" }: { placeholder?: string }) {
  const [show, setShow] = useState(false);
  return (
    <CustomTextField
      fullWidth
      type={show ? "text" : "password"}
      placeholder={placeholder}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label="toggle password"
                edge="end"
                size="small"
                onClick={() => setShow((s) => !s)}
              >
                {show ? <IconEyeOff size={18} /> : <IconEye size={18} />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
}

function BasicLayout() {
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
        <EmailWithSuffix />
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
          Send
        </Button>
      </Box>
    </Stack>
  );
}

function BasicWithIcons() {
  const iconSx = { color: "text.secondary" };
  return (
    <Stack spacing={2.5}>
      <Box>
        <FieldLabel>Name</FieldLabel>
        <CustomTextField
          fullWidth
          placeholder="John Deo"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <IconUser size={18} style={iconSx} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>
      <Box>
        <FieldLabel>Company</FieldLabel>
        <CustomTextField
          fullWidth
          placeholder="ACME Inc."
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <IconBuilding size={18} style={iconSx} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>
      <Box>
        <FieldLabel>Email</FieldLabel>
        <EmailWithSuffix startIcon={<IconMail size={18} style={iconSx} />} />
      </Box>
      <Box>
        <FieldLabel>Phone No</FieldLabel>
        <CustomTextField
          fullWidth
          placeholder="412 2150 451"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <IconPhone size={18} style={iconSx} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>
      <Box>
        <FieldLabel>Message</FieldLabel>
        <CustomTextField
          fullWidth
          multiline
          rows={4}
          placeholder="Hi, Do you have a moment to talk Joe?"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start" sx={{ alignItems: "flex-start", pt: 1.5 }}>
                  <IconMessage size={18} style={iconSx} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>
      <Box>
        <Button variant="contained" color="primary">
          Send
        </Button>
      </Box>
    </Stack>
  );
}

function MultiColumnSeparator() {
  return (
    <Stack spacing={3}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Account Details
      </Typography>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <FieldLabel>Username</FieldLabel>
          <CustomTextField fullWidth placeholder="John Deo" />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FieldLabel>Email</FieldLabel>
          <EmailWithSuffix />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FieldLabel>Password</FieldLabel>
          <PasswordField />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FieldLabel>Confirm Password</FieldLabel>
          <PasswordField placeholder="Confirm password" />
        </Grid>
      </Grid>

      <Divider />

      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Personal Info
      </Typography>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <FieldLabel>First Name</FieldLabel>
          <CustomTextField fullWidth placeholder="John" />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FieldLabel>Last Name</FieldLabel>
          <CustomTextField fullWidth placeholder="Deo" />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FieldLabel>Country</FieldLabel>
          <CustomTextField select fullWidth defaultValue="">
            <MenuItem value="">Select Country</MenuItem>
            <MenuItem value="us">United States</MenuItem>
            <MenuItem value="uk">United Kingdom</MenuItem>
            <MenuItem value="in">India</MenuItem>
            <MenuItem value="id">Indonesia</MenuItem>
          </CustomTextField>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FieldLabel>Language</FieldLabel>
          <CustomTextField select fullWidth defaultValue="">
            <MenuItem value="">Select Language</MenuItem>
            <MenuItem value="en">English</MenuItem>
            <MenuItem value="fr">French</MenuItem>
            <MenuItem value="es">Spanish</MenuItem>
          </CustomTextField>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FieldLabel>Birth Date</FieldLabel>
          <CustomTextField
            fullWidth
            type="date"
            slotProps={{
              inputLabel: { shrink: true },
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconCalendar size={18} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <FieldLabel>Phone no</FieldLabel>
          <CustomTextField fullWidth placeholder="123 4567 201" />
        </Grid>
      </Grid>

      <Stack direction="row" spacing={1.5}>
        <Button variant="contained" color="primary">
          Submit
        </Button>
        <Button variant="contained" color="error">
          Cancel
        </Button>
      </Stack>
    </Stack>
  );
}

function CollapsibleSection() {
  return (
    <Box>
      <Accordion
        defaultExpanded
        disableGutters
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          "&:before": { display: "none" },
        }}
      >
        <AccordionSummary expandIcon={<IconChevronDown size={20} />}>
          <Typography sx={{ fontWeight: 600 }}>Delivery Address</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <FieldLabel>Full Name</FieldLabel>
              <CustomTextField fullWidth placeholder="John Deo" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FieldLabel>Phone no</FieldLabel>
              <CustomTextField fullWidth placeholder="123 456 7201" />
            </Grid>
            <Grid size={12}>
              <FieldLabel>Address</FieldLabel>
              <CustomTextField
                fullWidth
                multiline
                rows={3}
                placeholder="150, Ring Road"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FieldLabel>City</FieldLabel>
              <CustomTextField fullWidth placeholder="City" />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FieldLabel>State</FieldLabel>
              <CustomTextField fullWidth placeholder="State" />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FieldLabel>Zip</FieldLabel>
              <CustomTextField fullWidth placeholder="Zip" />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      <Accordion
        disableGutters
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          mt: 2,
          "&:before": { display: "none" },
        }}
      >
        <AccordionSummary expandIcon={<IconChevronDown size={20} />}>
          <Typography sx={{ fontWeight: 600 }}>Billing Address</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <FieldLabel>Full Name</FieldLabel>
              <CustomTextField fullWidth placeholder="John Deo" />
            </Grid>
            <Grid size={12}>
              <FieldLabel>Address</FieldLabel>
              <CustomTextField
                fullWidth
                multiline
                rows={3}
                placeholder="Billing address"
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      <Box sx={{ mt: 2.5 }}>
        <Button variant="contained" color="primary">
          Submit
        </Button>
      </Box>
    </Box>
  );
}

function FormWithTabs() {
  const [tab, setTab] = useState(0);

  return (
    <Box>
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        sx={{ mb: 3, borderBottom: 1, borderColor: "divider" }}
      >
        <Tab label="Personal Info" />
        <Tab label="Account Details" />
        <Tab label="Social Links" />
      </Tabs>

      {tab === 0 && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>First Name</FieldLabel>
            <CustomTextField fullWidth placeholder="John" />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Last Name</FieldLabel>
            <CustomTextField fullWidth placeholder="Deo" />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Country</FieldLabel>
            <CustomTextField select fullWidth defaultValue="">
              <MenuItem value="">Select Country</MenuItem>
              <MenuItem value="us">United States</MenuItem>
              <MenuItem value="uk">United Kingdom</MenuItem>
              <MenuItem value="in">India</MenuItem>
            </CustomTextField>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Language</FieldLabel>
            <CustomTextField select fullWidth defaultValue="">
              <MenuItem value="">Select Language</MenuItem>
              <MenuItem value="en">English</MenuItem>
              <MenuItem value="fr">French</MenuItem>
            </CustomTextField>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Birth Date</FieldLabel>
            <CustomTextField
              fullWidth
              type="date"
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Phone no</FieldLabel>
            <CustomTextField fullWidth placeholder="123 456 7201" />
          </Grid>
        </Grid>
      )}

      {tab === 1 && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Username</FieldLabel>
            <CustomTextField fullWidth placeholder="John Deo" />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Email</FieldLabel>
            <EmailWithSuffix />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Password</FieldLabel>
            <PasswordField />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Confirm Password</FieldLabel>
            <PasswordField placeholder="Confirm password" />
          </Grid>
        </Grid>
      )}

      {tab === 2 && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Twitter</FieldLabel>
            <CustomTextField fullWidth placeholder="https://twitter.com/username" />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Facebook</FieldLabel>
            <CustomTextField fullWidth placeholder="https://facebook.com/username" />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>Google</FieldLabel>
            <CustomTextField fullWidth placeholder="https://plus.google.com/username" />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <FieldLabel>LinkedIn</FieldLabel>
            <CustomTextField fullWidth placeholder="https://linkedin.com/username" />
          </Grid>
        </Grid>
      )}

      <Box sx={{ mt: 3 }}>
        <Button variant="contained" color="primary">
          Submit
        </Button>
      </Box>
    </Box>
  );
}

export default function FormVerticalApp() {
  return (
    <Box>
      <KcsiPageHeader title="Vertical Form" />
      <Stack spacing={3}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <KcsiChildCard title="Basic Layout">
              <BasicLayout />
            </KcsiChildCard>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex", alignItems: "stretch" }}>
            <KcsiChildCard title="Basic with Icons">
              <BasicWithIcons />
            </KcsiChildCard>
          </Grid>
        </Grid>

        <KcsiChildCard title="Multi Column with Form Separator">
          <MultiColumnSeparator />
        </KcsiChildCard>

        <KcsiChildCard title="Collapsible Section">
          <CollapsibleSection />
        </KcsiChildCard>

        <KcsiChildCard title="Form with Tabs">
          <FormWithTabs />
        </KcsiChildCard>
      </Stack>
    </Box>
  );
}
