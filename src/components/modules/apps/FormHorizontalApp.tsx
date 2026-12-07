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

function HLabel({
  children,
  align = "left",
}: {
  children: ReactNode;
  align?: "left" | "right";
}) {
  return (
    <Typography
      variant="subtitle1"
      sx={{
        fontWeight: 600,
        textAlign: { xs: "left", sm: align },
        pr: align === "right" ? { sm: 2 } : 0,
      }}
    >
      {children}
    </Typography>
  );
}

function HRow({
  label,
  children,
  align = "left",
}: {
  label: string;
  children: ReactNode;
  align?: "left" | "right";
}) {
  return (
    <Grid container spacing={2} sx={{ alignItems: "center" }}>
      <Grid size={{ xs: 12, sm: 3 }}>
        <HLabel align={align}>{label}</HLabel>
      </Grid>
      <Grid size={{ xs: 12, sm: 9 }}>{children}</Grid>
    </Grid>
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
      <HRow label="Name">
        <CustomTextField fullWidth placeholder="John Deo" />
      </HRow>
      <HRow label="Company">
        <CustomTextField fullWidth placeholder="ACME Inc." />
      </HRow>
      <HRow label="Email">
        <EmailWithSuffix />
      </HRow>
      <HRow label="Phone No">
        <CustomTextField fullWidth placeholder="412 2150 451" />
      </HRow>
      <HRow label="Message">
        <CustomTextField
          fullWidth
          multiline
          rows={4}
          placeholder="Hi, Do you have a moment to talk Joe?"
        />
      </HRow>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 3 }} />
        <Grid size={{ xs: 12, sm: 9 }}>
          <Button variant="contained" color="primary">
            Send
          </Button>
        </Grid>
      </Grid>
    </Stack>
  );
}

function BasicWithIcons() {
  const iconSx = { color: "text.secondary" };
  return (
    <Stack spacing={2.5}>
      <HRow label="Name">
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
      </HRow>
      <HRow label="Company">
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
      </HRow>
      <HRow label="Email">
        <EmailWithSuffix
          startIcon={<IconMail size={18} style={iconSx} />}
        />
      </HRow>
      <HRow label="Phone No">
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
      </HRow>
      <HRow label="Message">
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
      </HRow>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 3 }} />
        <Grid size={{ xs: 12, sm: 9 }}>
          <Button variant="contained" color="primary">
            Send
          </Button>
        </Grid>
      </Grid>
    </Stack>
  );
}

function FormSeparator() {
  return (
    <Stack spacing={3}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Account Details
      </Typography>
      <Stack spacing={2.5}>
        <HRow label="Username">
          <CustomTextField fullWidth placeholder="John Deo" />
        </HRow>
        <HRow label="Email">
          <EmailWithSuffix />
        </HRow>
        <HRow label="Password">
          <PasswordField />
        </HRow>
      </Stack>
      <Divider />
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Personal Info
      </Typography>
      <Stack spacing={2.5}>
        <HRow label="Full Name">
          <CustomTextField fullWidth placeholder="John Deo" />
        </HRow>
        <HRow label="Country">
          <CustomTextField select fullWidth defaultValue="">
            <MenuItem value="">Select Country</MenuItem>
            <MenuItem value="us">United States</MenuItem>
            <MenuItem value="uk">United Kingdom</MenuItem>
            <MenuItem value="in">India</MenuItem>
            <MenuItem value="id">Indonesia</MenuItem>
          </CustomTextField>
        </HRow>
        <HRow label="Birth Date">
          <CustomTextField
            fullWidth
            type="date"
            placeholder="mm/dd/yyyy"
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
        </HRow>
        <HRow label="Phone no">
          <CustomTextField fullWidth placeholder="123 456 7201" />
        </HRow>
      </Stack>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 3 }} />
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack direction="row" spacing={1.5}>
            <Button variant="contained" color="primary">
              Submit
            </Button>
            <Button variant="contained" color="error">
              Cancel
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}

function FormLabelAlignment() {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 6 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
          Left Aligned
        </Typography>
        <Stack spacing={2.5}>
          <HRow label="Name" align="left">
            <CustomTextField fullWidth placeholder="John Deo" />
          </HRow>
          <HRow label="Email" align="left">
            <EmailWithSuffix />
          </HRow>
          <HRow label="Company" align="left">
            <CustomTextField fullWidth placeholder="ACME Inc." />
          </HRow>
        </Stack>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
          Right Aligned
        </Typography>
        <Stack spacing={2.5}>
          <HRow label="Name" align="right">
            <CustomTextField fullWidth placeholder="John Deo" />
          </HRow>
          <HRow label="Email" align="right">
            <EmailWithSuffix />
          </HRow>
          <HRow label="Company" align="right">
            <CustomTextField fullWidth placeholder="ACME Inc." />
          </HRow>
        </Stack>
      </Grid>
      <Grid size={12}>
        <Button variant="contained" color="primary">
          Submit
        </Button>
      </Grid>
    </Grid>
  );
}

function CollapsibleSection() {
  return (
    <Box>
      <Accordion defaultExpanded disableGutters elevation={0} sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2, "&:before": { display: "none" } }}>
        <AccordionSummary expandIcon={<IconChevronDown size={20} />}>
          <Typography sx={{ fontWeight: 600 }}>Delivery Address</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Stack spacing={2.5}>
            <HRow label="Full Name">
              <CustomTextField fullWidth placeholder="John Deo" />
            </HRow>
            <HRow label="Phone no">
              <CustomTextField fullWidth placeholder="123 456 7201" />
            </HRow>
            <HRow label="Address">
              <CustomTextField
                fullWidth
                multiline
                rows={3}
                placeholder="150, Ring Road"
              />
            </HRow>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 3 }} />
              <Grid size={{ xs: 12, sm: 9 }}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <CustomTextField fullWidth placeholder="City" />
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <CustomTextField fullWidth placeholder="State" />
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <CustomTextField fullWidth placeholder="Zip" />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Stack>
        </AccordionDetails>
      </Accordion>
      <Accordion disableGutters elevation={0} sx={{ border: "1px solid", borderColor: "divider", borderRadius: 2, mt: 2, "&:before": { display: "none" } }}>
        <AccordionSummary expandIcon={<IconChevronDown size={20} />}>
          <Typography sx={{ fontWeight: 600 }}>Billing Address</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Stack spacing={2.5}>
            <HRow label="Full Name">
              <CustomTextField fullWidth placeholder="John Deo" />
            </HRow>
            <HRow label="Address">
              <CustomTextField fullWidth multiline rows={3} placeholder="Billing address" />
            </HRow>
          </Stack>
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
        <Stack spacing={2.5}>
          <HRow label="First Name">
            <CustomTextField fullWidth placeholder="John" />
          </HRow>
          <HRow label="Last Name">
            <CustomTextField fullWidth placeholder="Deo" />
          </HRow>
          <HRow label="Country">
            <CustomTextField select fullWidth defaultValue="">
              <MenuItem value="">Select Country</MenuItem>
              <MenuItem value="us">United States</MenuItem>
              <MenuItem value="uk">United Kingdom</MenuItem>
              <MenuItem value="in">India</MenuItem>
            </CustomTextField>
          </HRow>
          <HRow label="Birth Date">
            <CustomTextField fullWidth type="date" slotProps={{ inputLabel: { shrink: true } }} />
          </HRow>
          <HRow label="Phone no">
            <CustomTextField fullWidth placeholder="123 456 7201" />
          </HRow>
        </Stack>
      )}

      {tab === 1 && (
        <Stack spacing={2.5}>
          <HRow label="Username">
            <CustomTextField fullWidth placeholder="John Deo" />
          </HRow>
          <HRow label="Email">
            <EmailWithSuffix />
          </HRow>
          <HRow label="Password">
            <PasswordField />
          </HRow>
          <HRow label="Confirm">
            <PasswordField placeholder="Confirm password" />
          </HRow>
        </Stack>
      )}

      {tab === 2 && (
        <Stack spacing={2.5}>
          <HRow label="Twitter">
            <CustomTextField fullWidth placeholder="https://twitter.com/username" />
          </HRow>
          <HRow label="Facebook">
            <CustomTextField fullWidth placeholder="https://facebook.com/username" />
          </HRow>
          <HRow label="Google">
            <CustomTextField fullWidth placeholder="https://plus.google.com/username" />
          </HRow>
          <HRow label="LinkedIn">
            <CustomTextField fullWidth placeholder="https://linkedin.com/username" />
          </HRow>
        </Stack>
      )}

      <Box sx={{ mt: 3 }}>
        <Button variant="contained" color="primary">
          Submit
        </Button>
      </Box>
    </Box>
  );
}

export default function FormHorizontalApp() {
  return (
    <Box>
      <KcsiPageHeader title="Horizontal Form" />
      <Stack spacing={3}>
        <KcsiChildCard title="Basic Layout">
          <BasicLayout />
        </KcsiChildCard>
        <KcsiChildCard title="Basic with Icons">
          <BasicWithIcons />
        </KcsiChildCard>
        <KcsiChildCard title="Form Separator">
          <FormSeparator />
        </KcsiChildCard>
        <KcsiChildCard title="Form Label Alignment">
          <FormLabelAlignment />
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
