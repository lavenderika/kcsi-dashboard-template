"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Avatar,
  AvatarGroup,
  Box,
  Breadcrumbs,
  Button,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  Fab,
  Grid,
  IconButton,
  LinearProgress,
  Rating,
  Slider,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import {
  IconArrowDownLeft,
  IconCalendarEvent,
  IconChartBar,
  IconCircle,
  IconCurrencyDollar,
  IconEye,
  IconMapPin,
  IconMessage2,
  IconPlayerPlay,
  IconPlayerSkipBack,
  IconPlayerSkipForward,
  IconShoppingCart,
  IconVolume,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

const METRICS = [
  {
    value: "2358",
    change: "+23%",
    label: "Sales",
    icon: IconChartBar,
    up: true,
  },
  {
    value: "356",
    change: "-12%",
    label: "Refunds",
    icon: IconArrowDownLeft,
    up: false,
  },
  {
    value: "235.8",
    change: "+23%",
    label: "Earnings",
    icon: IconCurrencyDollar,
    up: true,
  },
];

const BLOGS = [
  {
    cover: "/images/products/product-1.jpg",
    avatar: "/images/profile/user-1.jpg",
    category: "Social",
    title: "As yen tumbles, gadget-loving Japan goes for iPhones",
    views: "9,125",
    comments: "3",
    date: "Mon, Dec 19",
  },
  {
    cover: "/images/products/product-2.jpg",
    avatar: "/images/profile/user-2.png",
    category: "Gadget",
    title: "Intel loses bid to revive antitrust case against patent foe Fortress",
    views: "9,125",
    comments: "3",
    date: "Sun, Dec 18",
  },
  {
    cover: "/images/products/product-3.jpg",
    avatar: "/images/profile/user-3.png",
    category: "Health",
    title: "COVID outbreak deepens as more lockdowns loom in China",
    views: "9,125",
    comments: "3",
    date: "Sat, Dec 17",
  },
];

const PRODUCTS = [
  {
    img: "/images/products/s4.jpg",
    title: "Boat Headphone",
    price: "$50",
    old: "$65",
    rating: 4,
  },
  {
    img: "/images/products/s5.jpg",
    title: "MacBook Air Pro",
    price: "$650",
    old: "$900",
    rating: 5,
  },
  {
    img: "/images/products/s7.jpg",
    title: "Red Valvet Dress",
    price: "$150",
    old: "$200",
    rating: 3,
  },
  {
    img: "/images/products/s11.jpg",
    title: "Cute Soft Teddybear",
    price: "$285",
    old: "$345",
    rating: 2,
  },
];

const MUSIC = [
  {
    title: "Uptown",
    artist: "Jon Deo",
    cover: "/images/products/s1.jpg",
  },
  {
    title: "Lumina",
    artist: "Sonya",
    cover: "/images/products/s2.jpg",
  },
  {
    title: "Eterna",
    artist: "Deep Blue",
    cover: "/images/products/s3.jpg",
  },
];

const FOLLOW = [
  {
    name: "Andrew Grant",
    location: "El Salvador",
    avatar: "/images/profile/user-1.jpg",
  },
  {
    name: "Leo Pratt",
    location: "Bulgaria",
    avatar: "/images/profile/user-2.png",
  },
  {
    name: "Charles Nye",
    location: "Nepal",
    avatar: "/images/profile/user-3.png",
  },
];

const FRIENDS = [
  {
    name: "Betty Adams",
    avatar: "/images/profile/user-1.jpg",
  },
  {
    name: "Lora Powers",
    avatar: "/images/profile/user-2.png",
  },
  {
    name: "Sania Jenkins",
    avatar: "/images/profile/user-3.png",
  },
  {
    name: "Jonathan",
    avatar: "/images/profile/user-4.png",
  },
];

const MUTUAL = [
  "/images/profile/user-1.jpg",
  "/images/profile/user-2.png",
  "/images/profile/user-3.png",
];

const ACTIVITIES = [
  {
    title: "Meeting with clients",
    desc: "Project discussion",
    time: "5 mins",
    bgcolor: "primary.light",
    color: "primary.main",
  },
  {
    title: "Design Review",
    desc: "Weekly sync",
    time: "1 hour",
    bgcolor: "secondary.light",
    color: "secondary.main",
  },
  {
    title: "Team Lunch",
    desc: "Office cafeteria",
    time: "2 hours",
    bgcolor: "warning.light",
    color: "warning.main",
  },
  {
    title: "Client Call",
    desc: "Sprint planning",
    time: "4 hours",
    bgcolor: "error.light",
    color: "error.main",
  },
];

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
        Cards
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
        <Typography color="textPrimary">Cards</Typography>
      </Breadcrumbs>
    </Box>
  );
}

function MetricCards() {
  return (
    <Grid container spacing={3}>
      {METRICS.map((m) => {
        const Icon = m.icon;
        return (
          <Grid key={m.label} size={{ xs: 12, sm: 4, lg: 4 }}>
            <Box
              sx={{
                p: "30px",
                borderRadius: "18px",
                bgcolor: "primary.main",
                color: "#fff",
                height: "100%",
                minHeight: 170,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  bgcolor: "rgba(255,255,255,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 4,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <Icon size={22} stroke={1.6} color="#fff" />
              </Box>
              <Stack
                direction="row"
                spacing={0.5}
                sx={{ alignItems: "baseline", position: "relative", zIndex: 1 }}
              >
                <Typography variant="h4" sx={{ fontWeight: 600, color: "#fff" }}>
                  {m.value}
                </Typography>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontSize: 12,
                    ml: "3px",
                    color: m.up ? "#4bd08b" : "rgba(255,255,255,0.9)",
                  }}
                >
                  {m.change}
                </Typography>
              </Stack>
              <Typography
                variant="subtitle2"
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  mt: 0.5,
                  position: "relative",
                  zIndex: 1,
                }}
              >
                {m.label}
              </Typography>
              <Box
                component="img"
                src="/images/backgrounds/metric-wave.svg"
                alt=""
                sx={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: 120,
                  height: 80,
                  pointerEvents: "none",
                }}
              />
            </Box>
          </Grid>
        );
      })}
    </Grid>
  );
}

function BlogCards() {
  return (
    <Grid container spacing={3}>
      {BLOGS.map((b) => (
        <Grid key={b.title} size={{ xs: 12, sm: 4 }}>
          <BlankCard className="hoverCard" sx={{ p: 0 }}>
            <Box sx={{ position: "relative" }}>
              <CardMedia
                component="img"
                image={b.cover}
                alt={b.title}
                sx={{ height: 220, objectFit: "cover" }}
              />
              <Stack direction="row" sx={{ mt: "-45px", px: 3, alignItems: "flex-end" }}>
                <Avatar
                  src={b.avatar}
                  alt=""
                  sx={{ width: 40, height: 40, border: "2px solid #fff" }}
                />
                <Chip
                  label="2 min Read"
                  size="small"
                  sx={{
                    ml: "auto",
                    mt: "-21px",
                    bgcolor: "background.paper",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    height: 24,
                  }}
                />
              </Stack>
            </Box>
            <CardContent sx={{ p: "30px", pt: 2 }}>
              <Chip
                label={b.category}
                size="small"
                sx={{ mt: 2, fontWeight: 600, fontSize: "0.75rem", height: 24 }}
              />
              <Typography
                variant="h5"
                sx={{ mt: 3, mb: 3, fontWeight: 600, color: "inherit", textDecoration: "none" }}
                component="a"
                href="#"
              >
                {b.title}
              </Typography>
              <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <IconEye size={18} />
                  <Typography variant="subtitle2">{b.views}</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <IconMessage2 size={18} />
                  <Typography variant="subtitle2">{b.comments}</Typography>
                </Stack>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ ml: "auto", alignItems: "center" }}
                >
                  <IconCalendarEvent size={18} />
                  <Typography variant="subtitle2">{b.date}</Typography>
                </Stack>
              </Stack>
            </CardContent>
          </BlankCard>
        </Grid>
      ))}
    </Grid>
  );
}

function ProductCards() {
  return (
    <Grid container spacing={3}>
      {PRODUCTS.map((p) => (
        <Grid key={p.title} size={{ xs: 12, sm: 4, lg: 3 }}>
          <BlankCard className="hoverCard" sx={{ p: 0, position: "relative" }}>
            <Box sx={{ position: "relative" }}>
              <CardMedia
                component="img"
                image={p.img}
                alt={p.title}
                sx={{ height: 220, objectFit: "cover" }}
              />
              <Fab
                size="small"
                color="primary"
                aria-label="add to cart"
                sx={{
                  position: "absolute",
                  bottom: 15,
                  right: 15,
                  width: 30,
                  height: 30,
                  minHeight: 30,
                  boxShadow: "none",
                }}
              >
                <IconShoppingCart size={16} />
              </Fab>
            </Box>
            <CardContent sx={{ p: 3, pt: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {p.title}
              </Typography>
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  mt: 1,
                }}
              >
                <Stack direction="row" sx={{ alignItems: "center" }}>
                  <Typography variant="h6">{p.price}</Typography>
                  <Typography
                    color="textSecondary"
                    sx={{ ml: 1, textDecoration: "line-through" }}
                  >
                    {p.old}
                  </Typography>
                </Stack>
                <Rating
                  name={p.title}
                  size="small"
                  value={p.rating}
                  readOnly
                />
              </Stack>
            </CardContent>
          </BlankCard>
        </Grid>
      ))}
    </Grid>
  );
}

function MusicCards() {
  return (
    <Grid container spacing={3}>
      {MUSIC.map((m) => (
        <Grid key={m.title} size={{ xs: 12, sm: 4 }}>
          <BlankCard sx={{ p: 0, display: "flex" }}>
            <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <CardContent sx={{ flex: "1 0 auto", p: "30px" }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  {m.title}
                </Typography>
                <Typography variant="subtitle1" color="textSecondary">
                  {m.artist}
                </Typography>
              </CardContent>
              <Stack direction="row" spacing={2} sx={{ px: 2, pb: 3 }}>
                <IconButton aria-label="previous">
                  <IconPlayerSkipBack size={20} />
                </IconButton>
                <IconButton aria-label="play" color="error">
                  <IconPlayerPlay size={20} />
                </IconButton>
                <IconButton aria-label="next">
                  <IconPlayerSkipForward size={20} />
                </IconButton>
              </Stack>
            </Box>
            <CardMedia
              component="img"
              image={m.cover}
              alt={m.title}
              sx={{ width: "100%", maxWidth: 180, height: 180, objectFit: "cover" }}
            />
          </BlankCard>
        </Grid>
      ))}
    </Grid>
  );
}

function FollowCards() {
  return (
    <Grid container spacing={3}>
      {FOLLOW.map((u) => (
        <Grid key={u.name} size={{ xs: 12, sm: 4 }}>
          <BlankCard>
            <CardContent sx={{ p: "30px" }}>
              <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "space-between" }}
              >
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Avatar src={u.avatar} alt={u.name} />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {u.name}
                    </Typography>
                    <Typography
                      variant="subtitle2"
                      color="textSecondary"
                      sx={{ display: "flex", alignItems: "center", gap: "3px" }}
                    >
                      <IconMapPin size={14} />
                      {u.location}
                    </Typography>
                  </Box>
                </Stack>
                <Button variant="contained" color="primary">
                  Follow
                </Button>
              </Stack>
            </CardContent>
          </BlankCard>
        </Grid>
      ))}
    </Grid>
  );
}

function FriendCards() {
  return (
    <Grid container spacing={3}>
      {FRIENDS.map((f) => (
        <Grid key={f.name} size={{ xs: 12, sm: 6, lg: 3 }}>
          <BlankCard>
            <CardContent sx={{ p: "30px", textAlign: "center" }}>
              <Avatar
                src={f.avatar}
                alt={f.name}
                sx={{ width: 80, height: 80, mx: "auto" }}
              />
              <Stack
                direction="row"
                spacing={2}
                sx={{ mt: 3, justifyContent: "center", alignItems: "center" }}
              >
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    {f.name}
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <AvatarGroup
                      max={3}
                      sx={{
                        justifyContent: "center",
                        "& .MuiAvatar-root": {
                          width: 28,
                          height: 28,
                          border: "2px solid",
                          borderColor: "background.default",
                        },
                      }}
                    >
                      {MUTUAL.map((src) => (
                        <Avatar key={src} src={src} />
                      ))}
                    </AvatarGroup>
                    <Typography variant="subtitle2" color="textSecondary">
                      3 mutual friends
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
              <Stack
                direction="column"
                spacing={2}
                sx={{ mt: 3 }}
              >
                <Button
                  variant="text"
                  color="primary"
                  sx={{
                    bgcolor: "primary.light",
                    "&:hover": { bgcolor: "primary.main", color: "#fff" },
                  }}
                >
                  Add Friend
                </Button>
                <Button
                  variant="text"
                  color="secondary"
                  sx={{
                    bgcolor: "secondary.light",
                    "&:hover": { bgcolor: "secondary.main", color: "#fff" },
                  }}
                >
                  Remove
                </Button>
              </Stack>
            </CardContent>
          </BlankCard>
        </Grid>
      ))}
    </Grid>
  );
}

function SettingsAndGifts() {
  const [volume, setVolume] = useState(30);
  const [chatOn, setChatOn] = useState(true);

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
        <BlankCard>
          <CardContent sx={{ p: "30px" }}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
              Settings
            </Typography>
            <Stack spacing={3}>
              <Box>
                <Stack
                  direction="row"
                  sx={{ alignItems: "center", justifyContent: "space-between", mb: 1 }}
                >
                  <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                    <Avatar
                      sx={{
                        bgcolor: "primary.main",
                        width: 48,
                        height: 48,
                        borderRadius: "18px",
                      }}
                    >
                      <IconVolume size={22} />
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Sound
                    </Typography>
                  </Stack>
                  <Typography variant="subtitle2">{volume}%</Typography>
                </Stack>
                <Slider
                  value={volume}
                  onChange={(_, v) => setVolume(v as number)}
                  aria-label="volume"
                  sx={{
                    "& .MuiSlider-rail": {
                      height: 9,
                      borderRadius: 9,
                      opacity: 1,
                      bgcolor: "#f0f5f9",
                    },
                    "& .MuiSlider-track": { height: 9, borderRadius: 9 },
                    "& .MuiSlider-thumb": {
                      width: 23,
                      height: 23,
                      borderRadius: "50%",
                    },
                  }}
                />
              </Box>
              <Divider />
              <Stack
                direction="row"
                sx={{ alignItems: "center", justifyContent: "space-between" }}
              >
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Avatar
                    sx={{
                      bgcolor: "secondary.main",
                      width: 48,
                      height: 48,
                      borderRadius: "18px",
                    }}
                  >
                    <IconMessage2 size={22} />
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Chat
                  </Typography>
                </Stack>
                <Switch
                  checked={chatOn}
                  onChange={(e) => setChatOn(e.target.checked)}
                />
              </Stack>
              <Stack
                direction="row"
                spacing={2}
                sx={{ justifyContent: "flex-end", mt: 2 }}
              >
                <Button variant="outlined" color="error">
                  Cancel
                </Button>
                <Button variant="contained" color="primary">
                  Save
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </BlankCard>
      </Grid>

      {["Andrew Grant", "Leo Pratt"].map((name, i) => (
        <Grid key={name} size={{ xs: 12, sm: 6, lg: 4 }}>
          <BlankCard>
            <CardContent sx={{ p: "30px" }}>
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 3,
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  {name}
                </Typography>
                <IconButton color="secondary" size="small">
                  <IconCircle size={8} />
                </IconButton>
              </Stack>
              <Box
                component="img"
                src={
                  i === 0
                    ? "/images/products/s1.jpg"
                    : "/images/products/s2.jpg"
                }
                alt="gift"
                sx={{
                  width: "100%",
                  height: 160,
                  objectFit: "cover",
                  borderRadius: "36px",
                  display: "block",
                }}
              />
              <Button
                fullWidth
                variant="contained"
                color="primary"
                size="large"
                sx={{ mt: 3 }}
              >
                Gift to Friend ($50.00)
              </Button>
            </CardContent>
          </BlankCard>
        </Grid>
      ))}
    </Grid>
  );
}

function BottomCards() {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 5 }}>
        <BlankCard sx={{ p: 0 }}>
          <CardContent sx={{ p: "30px" }}>
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                mb: 3,
                gap: 2,
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                Upcoming Activity
              </Typography>
              <Typography variant="subtitle2" color="textSecondary">
                Today
              </Typography>
            </Stack>
            <Stack spacing={3} sx={{ mt: 5 }}>
              {ACTIVITIES.map((a) => (
                <Stack
                  key={a.title}
                  direction="row"
                  spacing={3}
                  sx={{ alignItems: "center", justifyContent: "space-between" }}
                >
                  <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                    <Avatar
                      sx={{
                        bgcolor: a.bgcolor,
                        color: a.color,
                        width: 40,
                        height: 40,
                        borderRadius: "18px",
                      }}
                    >
                      <IconCalendarEvent size={20} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {a.title}
                      </Typography>
                      <Typography variant="subtitle2" color="textSecondary">
                        {a.desc}
                      </Typography>
                    </Box>
                  </Stack>
                  <Typography variant="subtitle2" color="textSecondary">
                    {a.time}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </CardContent>
        </BlankCard>
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <BlankCard sx={{ p: 0, overflow: "hidden" }}>
          <Box
            sx={{
              bgcolor: "error.light",
              p: 3,
              textAlign: "center",
              borderRadius: 0,
            }}
          >
            <Box
              component="img"
              src="/images/backgrounds/events-gifts.svg"
              alt="figma tips"
              sx={{ width: "70%", maxWidth: 160, mx: "auto", display: "block" }}
            />
          </Box>
          <CardContent sx={{ p: "30px" }}>
            <Typography variant="h5" sx={{ fontWeight: 600, fontSize: 16, mb: 0.5 }}>
              Figma Tips and Tricks...
            </Typography>
            <Typography variant="subtitle2" sx={{ fontWeight: 500 }} color="textSecondary">
              Check out our latest tips for designers.
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{ mt: 3, alignItems: "center" }}
            >
              <AvatarGroup
                max={3}
                sx={{
                  "& .MuiAvatar-root": { width: 32, height: 32 },
                }}
              >
                {MUTUAL.map((src) => (
                  <Avatar key={src} src={src} />
                ))}
              </AvatarGroup>
              <Typography variant="subtitle2" color="textSecondary">
                +3
              </Typography>
            </Stack>
          </CardContent>
        </BlankCard>
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
        <BlankCard
          sx={{
            p: 0,
            bgcolor: "info.light",
            position: "relative",
          }}
        >
          <CardContent sx={{ p: "30px" }}>
            <Box sx={{ mb: 5 }}>
              <Stack
                direction="row"
                sx={{ justifyContent: "space-between", mb: 1 }}
              >
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  New Goals
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 500, color: "primary.main" }}
                >
                  83%
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={83}
                sx={{
                  height: 4,
                  borderRadius: "6px",
                  bgcolor: "#f0f5f9",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: "6px",
                    bgcolor: "primary.main",
                  },
                }}
              />
            </Box>
            <Box
              sx={{
                mb: 3,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Avatar
                  src="/images/profile/user-1.jpg"
                  alt="Top Developer"
                  sx={{ width: 60, height: 60 }}
                />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Top Developer
                  </Typography>
                  <Typography variant="subtitle2" color="textSecondary">
                    Johnathan Doe
                  </Typography>
                </Box>
              </Stack>
              <Chip
                label="#1 in DevOps"
                size="small"
                sx={{
                  fontWeight: 500,
                  color: "warning.main",
                  bgcolor: "transparent",
                }}
              />
            </Box>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 500, color: "text.secondary" }}
            >
              Prioritize the features your customers need &amp; clean up the rest.
            </Typography>
          </CardContent>
        </BlankCard>
      </Grid>
    </Grid>
  );
}

export default function CardsApp() {
  return (
    <Box>
      <PageHeader />
      <Stack spacing={3}>
        <MetricCards />
        <BlogCards />
        <ProductCards />
        <MusicCards />
        <FollowCards />
        <FriendCards />
        <SettingsAndGifts />
        <BottomCards />
      </Stack>
    </Box>
  );
}
