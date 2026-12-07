"use client";

import type { ReactNode } from "react";
import { useState } from "react";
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
  Slider,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { IconVolume, IconVolume2 } from "@tabler/icons-react";
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";
import { KcsiCodeAction, KcsiPageHeader, KcsiParentCard } from "./KcsiChrome";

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

const pickerFieldSx = {
  width: "100%",
  "& .MuiOutlinedInput-root": {
    borderRadius: "7px",
  },
  "& .MuiSvgIcon-root": {
    width: 18,
    height: 18,
  },
};

const RangeSlider = styled(Slider)(({ theme }) => ({
  "& .MuiSlider-rail": {
    height: 9,
    borderRadius: 9,
    opacity: 1,
    backgroundColor: theme.palette.grey[200],
  },
  "& .MuiSlider-track": {
    height: 9,
    borderRadius: 9,
  },
  "& .MuiSlider-thumb": {
    width: 23,
    height: 23,
    backgroundColor: theme.palette.primary.main,
  },
}));

const VolumeSlider = styled(Slider)(({ theme }) => ({
  "& .MuiSlider-rail": {
    height: 9,
    borderRadius: 9,
    opacity: 1,
    backgroundColor: theme.palette.grey[200],
  },
  "& .MuiSlider-track": {
    height: 9,
    borderRadius: 9,
  },
  "& .MuiSlider-thumb": {
    width: 23,
    height: 23,
    backgroundColor: theme.palette.primary.main,
  },
}));

function CustomFormBody() {
  const [gender, setGender] = useState("male");
  const [range, setRange] = useState<number[]>([750, 950]);
  const [volume, setVolume] = useState(30);
  const [time, setTime] = useState<Date | null>(null);
  const [dateTime, setDateTime] = useState<Date | null>(null);
  const [checks, setChecks] = useState({ one: true, two: false });

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Stack spacing={3}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <FieldLabel>Name</FieldLabel>
            <CustomTextField fullWidth placeholder="Enter text" />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <FieldLabel>Company Name</FieldLabel>
            <CustomTextField fullWidth placeholder="Enter text" />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <FieldLabel>Industry Type</FieldLabel>
            <CustomTextField fullWidth disabled placeholder="Disabled filed" />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <FieldLabel>Select</FieldLabel>
            <CustomTextField select fullWidth defaultValue="1">
              <MenuItem value="1">One</MenuItem>
              <MenuItem value="2">Two</MenuItem>
              <MenuItem value="3">Three</MenuItem>
            </CustomTextField>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <FieldLabel>Time</FieldLabel>
            <TimePicker
              value={time}
              onChange={(v) => setTime(v)}
              slots={{ openPickerIcon: AccessTimeIcon }}
              slotProps={{
                textField: {
                  fullWidth: true,
                  sx: pickerFieldSx,
                },
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <FieldLabel>Date</FieldLabel>
            <DateTimePicker
              value={dateTime}
              onChange={(v) => setDateTime(v)}
              slots={{ openPickerIcon: CalendarTodayIcon }}
              slotProps={{
                textField: {
                  fullWidth: true,
                  sx: pickerFieldSx,
                },
              }}
            />
          </Grid>
        </Grid>

        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Lorem ipsum dolor sit amet
          </Typography>
          <RadioGroup
            row
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <FormControlLabel value="male" control={<Radio />} label="Male" />
            <FormControlLabel value="female" control={<Radio />} label="Female" />
            <FormControlLabel
              value="disabled"
              disabled
              control={<Radio />}
              label="Disabled"
            />
          </RadioGroup>
        </Box>

        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Industry Type
          </Typography>
          <FormGroup row>
            <FormControlLabel
              control={
                <Checkbox
                  checked={checks.one}
                  onChange={(e) =>
                    setChecks((c) => ({ ...c, one: e.target.checked }))
                  }
                />
              }
              label="Enter text"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={checks.two}
                  onChange={(e) =>
                    setChecks((c) => ({ ...c, two: e.target.checked }))
                  }
                />
              }
              label="Enter text"
            />
            <FormControlLabel
              disabled
              control={<Checkbox />}
              label="Disabled"
            />
          </FormGroup>
        </Box>

        <Box>
          <RangeSlider
            value={range}
            onChange={(_, v) => setRange(v as number[])}
            min={0}
            max={1500}
            valueLabelDisplay="auto"
          />
          <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
            <CustomTextField
              size="small"
              value={range[0]}
              onChange={(e) => {
                const n = Number(e.target.value);
                if (!Number.isNaN(n)) setRange([n, range[1]]);
              }}
              sx={{ width: 96 }}
            />
            <CustomTextField
              size="small"
              value={range[1]}
              onChange={(e) => {
                const n = Number(e.target.value);
                if (!Number.isNaN(n)) setRange([range[0], n]);
              }}
              sx={{ width: 96 }}
            />
          </Stack>
        </Box>

        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <IconVolume2 size={20} />
          <VolumeSlider
            aria-label="volume"
            value={volume}
            onChange={(_, v) => setVolume(v as number)}
          />
          <IconVolume size={20} />
        </Stack>

        <FormGroup row sx={{ gap: 1 }}>
          <FormControlLabel control={<Switch />} label="Enter text" />
          <FormControlLabel control={<Switch defaultChecked />} label="Enter text" />
          <FormControlLabel disabled control={<Switch />} label="Disabled" />
          <FormControlLabel
            disabled
            control={<Switch defaultChecked />}
            label="Disabled"
          />
        </FormGroup>
      </Stack>
    </LocalizationProvider>
  );
}

export default function FormCustomApp() {
  return (
    <Box>
      <KcsiPageHeader title="Custom Form" subtitle="custom designed element" />
      <KcsiParentCard
        title="Custom Form"
        action={<KcsiCodeAction />}
        footer={
          <Stack
            direction="row"
            spacing={1.5}
            useFlexGap
            sx={{
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap" }}>
              <Button variant="contained" color="primary">
                Add New
              </Button>
              <Button
                variant="contained"
                color="secondary"
                sx={{ bgcolor: "grey.200", color: "text.primary", boxShadow: "none" }}
              >
                Add New
              </Button>
              <Button variant="text" color="inherit">
                Add New
              </Button>
            </Stack>
            <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap" }}>
              <Button variant="contained" color="secondary">
                Add New
              </Button>
              <Button variant="contained" color="success">
                Add New
              </Button>
            </Stack>
          </Stack>
        }
      >
        <CustomFormBody />
      </KcsiParentCard>
    </Box>
  );
}
