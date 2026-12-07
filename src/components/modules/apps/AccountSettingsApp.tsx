"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  CardContent,
  Checkbox,
  Divider,
  Grid,
  IconButton,
  MenuItem,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  IconArticle,
  IconBell,
  IconCircle,
  IconDeviceLaptop,
  IconDeviceMobile,
  IconLock,
  IconUserCircle,
  IconX,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";

const DEFAULT_AVATAR = "/images/profile/user-1.jpg";

const LOCATIONS = ["India", "United Kingdom", "United States", "Romania"];
const CURRENCIES = ["India (INR)", "United Kingdom (GBP)", "United States (USD)"];

type NotifKey =
  | "newsletter"
  | "orderConfirm"
  | "orderStatus"
  | "orderDelivered"
  | "emailNotif";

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
      <Typography variant="h4" fontWeight={600} sx={{ mb: 0 }}>
        Account Setting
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
        <Typography color="textPrimary">Account Setting</Typography>
      </Breadcrumbs>
    </Box>
  );
}

function SectionTitle({
  title,
  subtitle,
  titleMb = 1,
  subtitleMb = 3,
}: {
  title: string;
  subtitle?: string;
  titleMb?: number;
  subtitleMb?: number;
}) {
  return (
    <>
      <Typography variant="h5" fontWeight={600} sx={{ mb: titleMb }}>
        {title}
      </Typography>
      {subtitle ? (
        <Typography variant="body1" color="textPrimary" component="p" sx={{ mb: subtitleMb }}>
          {subtitle}
        </Typography>
      ) : null}
    </>
  );
}

function FieldLabel({ children, first }: { children: React.ReactNode; first?: boolean }) {
  return (
    <Typography
      variant="subtitle1"
      fontWeight={600}
      component="label"
      sx={{ display: "block", mb: "5px", mt: first ? 0 : "25px" }}
    >
      {children}
    </Typography>
  );
}

function ActionRow() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-end",
        mt: 3,
        gap: 2,
      }}
    >
      <Button
        variant="contained"
        color="primary"
        size="large"
        sx={{ borderRadius: "25px", boxShadow: "none", px: 2.75 }}
      >
        Save
      </Button>
      <Button
        color="error"
        size="large"
        sx={{
          borderRadius: "25px",
          boxShadow: "none",
          px: "15px",
          bgcolor: "#ffede9",
          "&:hover": { bgcolor: "error.main", color: "#fff" },
        }}
      >
        Cancel
      </Button>
    </Box>
  );
}

function AccountTab() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState(DEFAULT_AVATAR);
  const [name, setName] = useState("Mathew Anderson");
  const [store, setStore] = useState("Maxima Studio");
  const [location, setLocation] = useState("India");
  const [currency, setCurrency] = useState("India (INR)");
  const [email, setEmail] = useState("info@kcsi.local");
  const [phone, setPhone] = useState("+62 812 3456 7890");
  const [address, setAddress] = useState("Jakarta, Indonesia");
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAvatar(url);
  };

  return (
    <Box>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <SectionTitle
                title="Change Profile"
                subtitle="Change your profile picture from here"
              />
              <Box sx={{ textAlign: "center", display: "flex", justifyContent: "center" }}>
                <Avatar
                  src={avatar}
                  alt="profile"
                  sx={{ width: 120, height: 120, margin: "0 auto" }}
                />
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  mt: 3,
                  mb: 3,
                  gap: 2,
                }}
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/gif"
                  hidden
                  onChange={onUpload}
                />
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => fileRef.current?.click()}
                  sx={{ borderRadius: "25px", boxShadow: "none" }}
                >
                  Upload
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => setAvatar(DEFAULT_AVATAR)}
                  sx={{
                    borderRadius: "25px",
                    boxShadow: "none",
                    "&:hover": { bgcolor: "error.main", color: "#fff" },
                  }}
                >
                  Reset
                </Button>
              </Box>
              <Typography variant="body1" color="textPrimary" sx={{ mb: 0, textAlign: "center" }}>
                Allowed JPG, GIF or PNG. Max size of 800K
              </Typography>
            </CardContent>
          </BlankCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <SectionTitle
                title="Change Password"
                subtitle="To change your password please confirm here"
              />
              <FieldLabel first>Current Password</FieldLabel>
              <CustomTextField
                fullWidth
                type="password"
                value={currentPw}
                onChange={(e) => setCurrentPw(e.target.value)}
              />
              <FieldLabel>New Password</FieldLabel>
              <CustomTextField
                fullWidth
                type="password"
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
              />
              <FieldLabel>Confirm Password</FieldLabel>
              <CustomTextField
                fullWidth
                type="password"
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
              />
            </CardContent>
          </BlankCard>
        </Grid>

        <Grid size={12}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <SectionTitle
                title="Personal Details"
                subtitle="To change your personal detail , edit and save from here"
              />
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel first>Your Name</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel first>Store Name</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={store}
                    onChange={(e) => setStore(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel>Location</FieldLabel>
                  <CustomTextField
                    select
                    fullWidth
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  >
                    {LOCATIONS.map((l) => (
                      <MenuItem key={l} value={l}>
                        {l}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel>Currency</FieldLabel>
                  <CustomTextField
                    select
                    fullWidth
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                  >
                    {CURRENCIES.map((c) => (
                      <MenuItem key={c} value={c}>
                        {c}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel>Email</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel>Phone</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </Grid>
                <Grid size={12}>
                  <FieldLabel>Address</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </BlankCard>
        </Grid>
      </Grid>
      <ActionRow />
    </Box>
  );
}

function NotificationsTab() {
  const [email, setEmail] = useState("info@kcsi.local");
  const [prefs, setPrefs] = useState<Record<NotifKey, boolean>>({
    newsletter: false,
    orderConfirm: true,
    orderStatus: true,
    orderDelivered: false,
    emailNotif: true,
  });
  const [ignoreCookie, setIgnoreCookie] = useState(false);

  const toggle = (key: NotifKey) =>
    setPrefs((p) => ({ ...p, [key]: !p[key] }));

  const rows: { key: NotifKey; title: string; desc: string }[] = [
    {
      key: "newsletter",
      title: "Our newsletter",
      desc: "We'll always let you know about important changes",
    },
    {
      key: "orderConfirm",
      title: "Order Confirmation",
      desc: "You will be notified when customer order any product",
    },
    {
      key: "orderStatus",
      title: "Order Status Changed",
      desc: "You will be notified when customer make changes to the order",
    },
    {
      key: "orderDelivered",
      title: "Order Delivered",
      desc: "You will be notified once the order is delivered",
    },
    {
      key: "emailNotif",
      title: "Email Notification",
      desc: "Turn on email notificaiton to get updates through email",
    },
  ];

  return (
    <Box>
      <Grid container spacing={3}>
        <Grid size={12}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <SectionTitle
                title="Notification Preferences"
                subtitle="Select the notificaitons ou would like to receive via email. Please note that you cannot opt out of receving service messages, such as payment, security or legal notifications."
              />
              <FieldLabel first>Email Address*</FieldLabel>
              <CustomTextField
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Typography
                variant="body2"
                color="textSecondary"
                sx={{ mt: 1, mb: 2 }}
              >
                Required for notificaitons.
              </Typography>
              {rows.map((row) => (
                <Box
                  key={row.key}
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    py: 1.5,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Box>
                    <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5 }}>
                      {row.title}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {row.desc}
                    </Typography>
                  </Box>
                  <Checkbox
                    checked={prefs[row.key]}
                    onChange={() => toggle(row.key)}
                    color="primary"
                  />
                </Box>
              ))}
            </CardContent>
          </BlankCard>
        </Grid>

        <Grid size={12}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <SectionTitle
                title="Date & Time"
                subtitle="Time zones and calendar display settings."
              />
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5 }}>
                    Time zone
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    (UTC + 02:00) Athens, Bucharet
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ borderRadius: "25px", boxShadow: "none" }}
                >
                  Download
                </Button>
              </Box>
            </CardContent>
          </BlankCard>
        </Grid>

        <Grid size={12}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <Typography variant="h5" fontWeight={600} sx={{ mb: 2 }}>
                Ignore Tracking
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5 }}>
                    Ignore Browser Tracking
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Browser Cookie
                  </Typography>
                </Box>
                <Checkbox
                  checked={ignoreCookie}
                  onChange={() => setIgnoreCookie((v) => !v)}
                  color="primary"
                />
              </Box>
            </CardContent>
          </BlankCard>
        </Grid>
      </Grid>
      <ActionRow />
    </Box>
  );
}

function BillsTab() {
  const [businessName, setBusinessName] = useState("Visitor Analytics");
  const [sector, setSector] = useState("Arts, Media & Entertainment");
  const [bizAddress, setBizAddress] = useState("");
  const [country, setCountry] = useState("Romania");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  return (
    <Box>
      <Grid container spacing={3}>
        <Grid size={12}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
                Billing Information
              </Typography>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel first>Business Name*</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel first>Business Sector*</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel>Business Address*</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={bizAddress}
                    onChange={(e) => setBizAddress(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel>Country*</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel>First Name*</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FieldLabel>Last Name*</FieldLabel>
                  <CustomTextField
                    fullWidth
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </Grid>
              </Grid>
              <Box sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ borderRadius: "25px", boxShadow: "none" }}
                >
                  Add
                </Button>
              </Box>
            </CardContent>
          </BlankCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <SectionTitle
                title="Current Plan : Executive"
                subtitle="Thanks for being a premium member and supporting our development."
              />
              <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5 }}>
                Current Plan
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                750.000 Monthly Visits
              </Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ borderRadius: "25px", boxShadow: "none" }}
                >
                  Change Plan
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  sx={{
                    borderRadius: "25px",
                    boxShadow: "none",
                    "&:hover": { bgcolor: "error.main", color: "#fff" },
                  }}
                >
                  Reset Plan
                </Button>
              </Box>
            </CardContent>
          </BlankCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <SectionTitle
                title="Payment Method"
                subtitle="On 26 December, 2023"
              />
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 2,
                }}
              >
                <Box>
                  <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5 }}>
                    Visa
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    *****2102
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ borderRadius: "25px", boxShadow: "none" }}
                >
                  Edit
                </Button>
              </Box>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                If you updated your payment method, it will only be dislpayed here
                after your next billing cycle.
              </Typography>
              <Button
                color="error"
                sx={{
                  borderRadius: "25px",
                  boxShadow: "none",
                  px: "15px",
                  bgcolor: "#ffede9",
                  "&:hover": { bgcolor: "error.main", color: "#fff" },
                }}
              >
                Cancel Subscription
              </Button>
            </CardContent>
          </BlankCard>
        </Grid>
      </Grid>
      <ActionRow />
    </Box>
  );
}

function SecurityTab() {
  const [devices, setDevices] = useState([
    {
      id: 1,
      name: "iPhone 14",
      detail: "London UK, Oct 23 at 1:15 AM",
      icon: "mobile" as const,
    },
    {
      id: 2,
      name: "Macbook Air",
      detail: "Gujarat India, Oct 24 at 3:15 AM",
      icon: "laptop" as const,
    },
  ]);

  const methods = [
    { title: "Authentication App", desc: "Google auth app" },
    { title: "Another e-mail", desc: "E-mail to send verification link" },
    { title: "SMS Recovery", desc: "Your phone number or something" },
  ];

  return (
    <Box>
      <Grid container spacing={3}>
        <Grid size={12}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 2,
                  flexWrap: "wrap",
                  mb: 3,
                }}
              >
                <Box sx={{ flex: 1, minWidth: 220 }}>
                  <Typography variant="h5" fontWeight={600} sx={{ mb: 1 }}>
                    Two-factor Authentication
                  </Typography>
                  <Typography
                    variant="body1"
                    color="textSecondary"
                    component="p"
                    sx={{ mb: 0 }}
                  >
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Corporis sapiente sunt earum officiis laboriosam ut.
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ borderRadius: "25px", boxShadow: "none" }}
                >
                  Enable
                </Button>
              </Box>

              {methods.map((m) => (
                <Box
                  key={m.title}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    py: 2,
                    borderTop: "1px solid",
                    borderColor: "divider",
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography variant="h6" fontWeight={600} sx={{ mb: 0.5 }}>
                      {m.title}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {m.desc}
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    color="primary"
                    sx={{ borderRadius: "25px", boxShadow: "none" }}
                  >
                    Setup
                  </Button>
                </Box>
              ))}
            </CardContent>
          </BlankCard>
        </Grid>

        <Grid size={12}>
          <BlankCard>
            <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 2,
                  flexWrap: "wrap",
                  mb: 2,
                }}
              >
                <Box>
                  <Typography variant="h5" fontWeight={600} sx={{ mb: 1 }}>
                    Devices
                  </Typography>
                  <Typography variant="body1" color="textSecondary" component="p">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit Rem.
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ borderRadius: "25px", boxShadow: "none" }}
                >
                  Sign out from all devices
                </Button>
              </Box>

              {devices.map((d) => (
                <Box
                  key={d.id}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    py: 2,
                    borderTop: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "12px",
                        bgcolor: "primary.light",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "primary.main",
                      }}
                    >
                      {d.icon === "mobile" ? (
                        <IconDeviceMobile size={22} />
                      ) : (
                        <IconDeviceLaptop size={22} />
                      )}
                    </Box>
                    <Box>
                      <Typography variant="h6" fontWeight={600}>
                        {d.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {d.detail}
                      </Typography>
                    </Box>
                  </Box>
                  <IconButton
                    size="small"
                    onClick={() =>
                      setDevices((list) => list.filter((x) => x.id !== d.id))
                    }
                  >
                    <IconX size={18} />
                  </IconButton>
                </Box>
              ))}

              <Box sx={{ mt: 3 }}>
                <Button
                  color="primary"
                  sx={{ borderRadius: "25px", boxShadow: "none", px: "15px" }}
                >
                  Need Help ?
                </Button>
              </Box>
            </CardContent>
          </BlankCard>
        </Grid>
      </Grid>
      <ActionRow />
    </Box>
  );
}

export default function AccountSettingsApp() {
  const [tab, setTab] = useState(0);

  return (
    <Box>
      <PageHeader />

      <BlankCard>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            minHeight: 72,
            px: { xs: 1, sm: 2 },
            "& .MuiTab-root": {
              minHeight: 72,
              textTransform: "none",
              fontSize: "0.875rem",
              color: "text.primary",
            },
            "& .Mui-selected": { color: "primary.main" },
          }}
        >
          <Tab
            icon={<IconUserCircle size={20} />}
            iconPosition="start"
            label="Account"
          />
          <Tab
            icon={<IconBell size={20} />}
            iconPosition="start"
            label="Notifications"
          />
          <Tab
            icon={<IconArticle size={20} />}
            iconPosition="start"
            label="Bills"
          />
          <Tab
            icon={<IconLock size={20} />}
            iconPosition="start"
            label="Security"
          />
        </Tabs>
        <Divider />
        <CardContent sx={{ p: "30px", "&:last-child": { pb: 3 } }}>
          {tab === 0 && <AccountTab />}
          {tab === 1 && <NotificationsTab />}
          {tab === 2 && <BillsTab />}
          {tab === 3 && <SecurityTab />}
        </CardContent>
      </BlankCard>
    </Box>
  );
}
