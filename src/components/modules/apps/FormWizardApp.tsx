"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import {
  Box,
  Button,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from "@mui/material";
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";
import {
  KcsiCodeAction,
  KcsiPageHeader,
  KcsiParentCard,
} from "./KcsiChrome";

const steps = ["Account", "Profile (Optional)", "Finish"];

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

function AccountStep() {
  return (
    <Stack spacing={2.5}>
      <Box>
        <FieldLabel>Name</FieldLabel>
        <CustomTextField fullWidth placeholder="Name" />
      </Box>
      <Box>
        <FieldLabel>Email</FieldLabel>
        <CustomTextField fullWidth type="email" placeholder="Email Address" />
      </Box>
      <Box>
        <FieldLabel>Password</FieldLabel>
        <CustomTextField fullWidth type="password" placeholder="Password" />
      </Box>
    </Stack>
  );
}

function ProfileStep() {
  return (
    <Stack spacing={2.5}>
      <Box>
        <FieldLabel>First Name</FieldLabel>
        <CustomTextField fullWidth placeholder="First Name" />
      </Box>
      <Box>
        <FieldLabel>Last Name</FieldLabel>
        <CustomTextField fullWidth placeholder="Last Name" />
      </Box>
      <Box>
        <FieldLabel>Address</FieldLabel>
        <CustomTextField
          fullWidth
          multiline
          rows={3}
          placeholder="Address"
        />
      </Box>
    </Stack>
  );
}

function FinishStep() {
  return (
    <Box sx={{ py: 4, textAlign: "center" }}>
      <Typography variant="h5" sx={{ fontWeight: 600 }} gutterBottom>
        All done!
      </Typography>
      <Typography color="textSecondary">
        You have successfully completed the form wizard.
      </Typography>
    </Box>
  );
}

export default function FormWizardApp() {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    setActiveStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const handleBack = () => {
    setActiveStep((s) => Math.max(s - 1, 0));
  };

  return (
    <Box>
      <KcsiPageHeader
        title="Form Wizard"
        subtitle="this is Form Wizard page"
      />
      <KcsiParentCard
        title="Form Wizard"
        action={<KcsiCodeAction />}
        footer={
          <Stack direction="row" sx={{ justifyContent: "space-between" }}>
            <Button
              variant="contained"
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{
                bgcolor: "grey.200",
                color: "text.primary",
                boxShadow: "none",
                "&.Mui-disabled": { bgcolor: "grey.100" },
              }}
            >
              Back
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={handleNext}
            >
              {activeStep === steps.length - 1 ? "Finish" : "Next"}
            </Button>
          </Stack>
        }
      >
        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === 0 && <AccountStep />}
        {activeStep === 1 && <ProfileStep />}
        {activeStep === 2 && <FinishStep />}
      </KcsiParentCard>
    </Box>
  );
}
