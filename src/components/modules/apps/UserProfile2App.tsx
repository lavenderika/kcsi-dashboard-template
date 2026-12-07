"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Avatar,
  Badge,
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import {
  IconBrandFacebook,
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandSkype,
  IconBrandTwitter,
  IconBriefcase,
  IconCards,
  IconHeart,
  IconId,
  IconLayoutGrid,
  IconLink,
  IconMail,
  IconMapPin,
  IconMessageCircle,
  IconMoodSmile,
  IconPaperclip,
  IconPhone,
  IconPlus,
  IconSchool,
  IconSearch,
  IconSettings,
  IconShare,
  IconUserCircle,
  IconUsers,
  IconWorld,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

type ProfileTab = "profile" | "teams" | "projects" | "connections";

const PROFILE = {
  name: "Mike Nielsen",
  role: "Admin",
  tagline: "Dream big. Think different. Do great!",
  avatar: "/images/profile/user1.jpg",
  cover: "/images/backgrounds/profilebg-2.jpg",
  bio: "Hello, I'm Mike Nielsen. I'm a professional who designs, develops, tests, and maintains software applications and systems.",
  phone: "(123) 456-7890",
  email: "jonathan@kcsi.local",
  skype: "jonathan.doe",
  location: "Newyork, USA - 100001",
  education: "Saint Josef Institute of Science",
  language: "English",
};

const TAB_ROUTES = [
  { label: "My Profile", href: "/apps/user-profile2/profile", icon: IconUserCircle, key: "profile" as const },
  { label: "Teams", href: "/apps/user-profile2/teams", icon: IconUsers, key: "teams" as const },
  { label: "Projects", href: "/apps/user-profile2/projects", icon: IconLayoutGrid, key: "projects" as const },
  { label: "Connections", href: "/apps/user-profile2/connections", icon: IconId, key: "connections" as const },
];

const SIDEBAR_TEAMS = [
  {
    title: "Backend Developer",
    members: "120 members",
    bgcolor: "primary.light",
    color: "primary.main",
    Icon: IconBrandSkype,
  },
  {
    title: "React Developer",
    members: "86 members",
    bgcolor: "success.light",
    color: "success.main",
    Icon: IconUsers,
  },
];

const STATS = [
  { value: "680", label: "Tasks Done", bgcolor: "primary.light", color: "primary.main", Icon: IconCards },
  { value: "42", label: "Projects", bgcolor: "success.light", color: "success.main", Icon: IconBriefcase },
  { value: "$780", label: "Sales", bgcolor: "error.light", color: "error.main", Icon: IconWorld },
];

const CONTACT_ROWS = [
  { label: "Call", value: PROFILE.phone, bgcolor: "error.light", color: "error.main", Icon: IconPhone },
  { label: "Email", value: PROFILE.email, bgcolor: "success.light", color: "success.main", Icon: IconMail },
  { label: "Skype", value: PROFILE.skype, bgcolor: "primary.light", color: "primary.main", Icon: IconBrandSkype },
];

const OTHER_ROWS = [
  { label: "Location", value: PROFILE.location, bgcolor: "warning.light", color: "warning.main", Icon: IconMapPin },
  { label: "Education", value: PROFILE.education, bgcolor: "secondary.light", color: "secondary.main", Icon: IconSchool },
  { label: "Language", value: PROFILE.language, bgcolor: "info.light", color: "info.main", Icon: IconWorld },
];

const AVATARS = [
  "/images/profile/user-1.jpg",
  "/images/profile/user-2.png",
  "/images/profile/user-3.png",
  "/images/profile/user-4.png",
  "/images/profile/user-5.png",
  "/images/profile/user-6.jpg",
  "/images/profile/user-7.jpg",
  "/images/profile/user-8.jpg",
  "/images/profile/user-9.jpg",
  "/images/profile/user-10.jpg",
];

type Post = {
  id: number;
  name: string;
  avatar: string;
  time: string;
  text: string;
  image?: string;
  likes: number;
  comments: number;
};

const FEED: Post[] = [
  {
    id: 1,
    name: "Macky Dawn",
    avatar: AVATARS[2],
    time: "15 min ago",
    text: "Men ine furiwnit viduvu obofniw nusfesi pivofes at gunloar he cole zafe zussiz upe hos nuhacniz famujud.",
    image: "/images/products/s1.jpg",
    likes: 67,
    comments: 2,
  },
  {
    id: 2,
    name: "Carry minati",
    avatar: AVATARS[5],
    time: "just now",
    text: "Zu raj ke iraopada cirmib bilbisos pe notnagrek buebfo rik bucnivsa si azasa hoci uwiven ivsaz ma nif.",
    likes: 1,
    comments: 0,
  },
  {
    id: 3,
    name: "Genelia Desouza",
    avatar: AVATARS[3],
    time: "15 min ago",
    text: "Awe jalalcu bu wowi upbevju taogi bi wa fefvohug gup pekpe be liwotu hecuvad mopfel bozu tugarge.",
    image: "/images/products/s4.jpg",
    likes: 320,
    comments: 1,
  },
];

const TEAMS = [
  { id: 1, name: "Tom Singleton", location: "Israel", avatar: AVATARS[9], followed: false },
  { id: 2, name: "Rebecca Clark", location: "Cayman Islands", avatar: AVATARS[1], followed: true },
  { id: 3, name: "Etta Davis", location: "Venezuela", avatar: AVATARS[2], followed: false },
  { id: 4, name: "Landon Holloway", location: "Norway", avatar: AVATARS[3], followed: true },
  { id: 5, name: "Marc Swanson", location: "Japan", avatar: AVATARS[4], followed: false },
  { id: 6, name: "Jimmy Griffin", location: "Bermuda", avatar: AVATARS[9], followed: true },
  { id: 7, name: "Minerva Jefferson", location: "Bahrain", avatar: AVATARS[1], followed: false },
  { id: 8, name: "Luella Houston", location: "Samoa", avatar: AVATARS[2], followed: false },
  { id: 9, name: "Dylan Valdez", location: "Malaysia", avatar: AVATARS[3], followed: true },
  { id: 10, name: "Mason Stevens", location: "Brazil", avatar: AVATARS[4], followed: false },
  { id: 11, name: "Ida Burke", location: "Brazil", avatar: AVATARS[5], followed: false },
  { id: 12, name: "Howard Fletcher", location: "Slovakia", avatar: AVATARS[6], followed: false },
  { id: 13, name: "Joshua Hammond", location: "Egypt", avatar: AVATARS[7], followed: false },
  { id: 14, name: "Susan Sherman", location: "Saint Barthélemy", avatar: AVATARS[8], followed: false },
  { id: 15, name: "Jordan Sanchez", location: "Pakistan", avatar: AVATARS[9], followed: false },
  { id: 16, name: "Olga Hale", location: "Timor-Leste", avatar: AVATARS[4], followed: true },
  { id: 17, name: "Helena Barrett", location: "Cuba", avatar: AVATARS[1], followed: true },
  { id: 18, name: "Verna Adams", location: "Armenia", avatar: AVATARS[2], followed: false },
  { id: 19, name: "Daisy Erickson", location: "Barbados", avatar: AVATARS[3], followed: true },
  { id: 20, name: "Alta Baldwin", location: "Turks and Caicos Islands", avatar: AVATARS[4], followed: true },
];

const PROJECTS = [
  { id: 1, name: "Aiden Wright", role: "Teacher", avatar: AVATARS[9] },
  { id: 2, name: "Fred Diaz", role: "Floral Designer", avatar: AVATARS[1] },
  { id: 3, name: "May Thornton", role: "Actuary", avatar: AVATARS[2] },
  { id: 4, name: "Rosalie James", role: "Lab Technician", avatar: AVATARS[3] },
  { id: 5, name: "Curtis Burgess", role: "Copywriter", avatar: AVATARS[4] },
  { id: 6, name: "Virgie Bennett", role: "Customer Service Manager", avatar: AVATARS[5] },
  { id: 7, name: "Alta Diaz", role: "Speech Pathologist", avatar: AVATARS[6] },
  { id: 8, name: "Christine Maxwell", role: "Customer Service Manager", avatar: AVATARS[7] },
  { id: 9, name: "Clifford Grant", role: "Advertising Director", avatar: AVATARS[8] },
  { id: 10, name: "Austin Simpson", role: "Nuclear Specialist", avatar: AVATARS[9] },
  { id: 11, name: "Jack Mason", role: "Lawyer", avatar: AVATARS[4] },
  { id: 12, name: "Kenneth Burke", role: "Biotechnical Researcher", avatar: AVATARS[1] },
  { id: 13, name: "Olivia Nunez", role: "Day Care Instructor", avatar: AVATARS[2] },
  { id: 14, name: "Devin Thompson", role: "Redevelopment Specialist", avatar: AVATARS[3] },
  { id: 15, name: "Troy Blake", role: "Design Engineer", avatar: AVATARS[4] },
  { id: 16, name: "Ola Olson", role: "Accountant", avatar: AVATARS[5] },
  { id: 17, name: "Jordan Hanson", role: "Surveyor", avatar: AVATARS[6] },
  { id: 18, name: "Jared Watson", role: "Aerospace Engineer", avatar: AVATARS[7] },
  { id: 19, name: "Barbara Sutton", role: "Business Manager", avatar: AVATARS[8] },
  { id: 20, name: "Ralph Alexander", role: "Mental Health Counselor", avatar: AVATARS[9] },
];

const PROJECT_SOCIALS = [
  { Icon: IconBrandFacebook, color: "#1877F2" },
  { Icon: IconBrandInstagram, color: "#D7336D" },
  { Icon: IconBrandGithub, color: "#006097" },
  { Icon: IconBrandTwitter, color: "#1C9CEA" },
];

const CONNECTIONS = [
  { id: 1, name: "Ernest Rios", role: "Network Operator", avatar: AVATARS[9], connected: false },
  { id: 2, name: "Devin Aguilar", role: "Construction Manager", avatar: AVATARS[1], connected: true },
  { id: 3, name: "Cornelia Palmer", role: "Bankruptcy Attorney", avatar: AVATARS[2], connected: false },
  { id: 4, name: "Charles Wolfe", role: "Purchasing Agent", avatar: AVATARS[3], connected: true },
  { id: 5, name: "Don Alexander", role: "Stress Specialist", avatar: AVATARS[4], connected: false },
  { id: 6, name: "Lily Rivera", role: "Hospital Administrator", avatar: AVATARS[5], connected: true },
  { id: 7, name: "Jesse Rhodes", role: "Diversity Manager", avatar: AVATARS[6], connected: false },
  { id: 8, name: "Maude Reynolds", role: "Statistician", avatar: AVATARS[7], connected: true },
];

function IconTile({
  bgcolor,
  color,
  children,
  size = 40,
}: {
  bgcolor: string;
  color: string;
  children: ReactNode;
  size?: number;
}) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: "18px",
        bgcolor,
        color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {children}
    </Box>
  );
}

function ProfileHeader() {
  const pathname = usePathname();
  const tabIndex = Math.max(
    0,
    TAB_ROUTES.findIndex((t) => pathname?.startsWith(t.href))
  );

  return (
    <Box sx={{ position: "relative", mb: 3 }}>
      <Box
        component="img"
        src={PROFILE.cover}
        alt="Profile cover"
        sx={{
          width: "100%",
          height: 330,
          objectFit: "cover",
          display: "block",
          borderRadius: "18px",
        }}
      />

      <BlankCard
        sx={{
          mx: 3,
          mt: "-48px",
          position: "relative",
          zIndex: 1,
          overflow: "visible",
        }}
      >
        <Box sx={{ p: 4, pb: 0 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            sx={{ alignItems: { xs: "flex-start", sm: "center" }, mb: 3 }}
          >
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              badgeContent={
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px solid #fff",
                  }}
                >
                  <IconPlus size={14} stroke={2.5} />
                </Box>
              }
            >
              <Avatar
                src={PROFILE.avatar}
                alt={PROFILE.name}
                sx={{ width: 100, height: 100 }}
              />
            </Badge>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  flexWrap: "wrap",
                }}
              >
                {PROFILE.name}
                <Box
                  component="span"
                  sx={{
                    bgcolor: "primary.light",
                    color: "primary.main",
                    fontSize: 12,
                    px: "7px",
                    lineHeight: "20px",
                    border: "1px solid",
                    borderColor: "primary.main",
                    borderRadius: "36px",
                    fontWeight: 500,
                  }}
                >
                  {PROFILE.role}
                </Box>
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 400, mt: "3px", mb: "4px" }}>
                {PROFILE.tagline}
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 1 }}
              >
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "100%",
                    bgcolor: "success.main",
                  }}
                />
                Active
              </Typography>
            </Box>

            <Button variant="contained" color="primary" sx={{ ml: { sm: "auto" } }}>
              Edit Profile
            </Button>
          </Stack>

          <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
            <Tabs
              value={tabIndex}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                minHeight: 50,
                "& .MuiTab-root": {
                  minHeight: 50,
                  textTransform: "none",
                  color: "text.primary",
                  py: "9px",
                  px: 2,
                },
                "& .MuiTab-icon": {
                  marginRight: "8px !important",
                  marginBottom: "0 !important",
                },
              }}
            >
              {TAB_ROUTES.map((t) => {
                const TabIcon = t.icon;
                return (
                  <Tab
                    key={t.href}
                    component={Link}
                    href={t.href}
                    icon={<TabIcon size={20} stroke={1.5} />}
                    iconPosition="start"
                    label={t.label}
                  />
                );
              })}
            </Tabs>
          </Box>
        </Box>
      </BlankCard>
    </Box>
  );
}

function AboutCard() {
  return (
    <BlankCard>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
          About me
        </Typography>
        <Typography variant="subtitle1" color="textPrimary" sx={{ fontWeight: 500, mb: 2 }}>
          {PROFILE.bio}
        </Typography>

        <Divider />

        <Typography variant="h5" sx={{ fontWeight: 600, mt: 2, mb: 2 }}>
          Contact
        </Typography>
        <Stack spacing={3} sx={{ mb: 3 }}>
          {CONTACT_ROWS.map((row) => {
            const RowIcon = row.Icon;
            return (
              <Stack key={row.label} direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <IconTile bgcolor={row.bgcolor} color={row.color}>
                  <RowIcon size={20} stroke={1.5} />
                </IconTile>
                <Box>
                  <Typography variant="h6" sx={{ fontSize: 14, fontWeight: 600 }}>
                    {row.label}
                  </Typography>
                  <Typography variant="subtitle2">{row.value}</Typography>
                </Box>
              </Stack>
            );
          })}
        </Stack>

        <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
          Other
        </Typography>
        <Stack spacing={3} sx={{ mb: 3 }}>
          {OTHER_ROWS.map((row) => {
            const RowIcon = row.Icon;
            return (
              <Stack key={row.label} direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <IconTile bgcolor={row.bgcolor} color={row.color}>
                  <RowIcon size={20} stroke={1.5} />
                </IconTile>
                <Box>
                  <Typography variant="h6" sx={{ fontSize: 14, fontWeight: 600 }}>
                    {row.label}
                  </Typography>
                  <Typography variant="subtitle2">{row.value}</Typography>
                </Box>
              </Stack>
            );
          })}
        </Stack>

        <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
          Teams
        </Typography>
        <Stack spacing={3} sx={{ mb: 2 }}>
          {SIDEBAR_TEAMS.map((team) => {
            const TeamIcon = team.Icon;
            return (
              <Stack key={team.title} direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <IconTile bgcolor={team.bgcolor} color={team.color}>
                  <TeamIcon size={20} stroke={1.5} />
                </IconTile>
                <Box>
                  <Typography variant="h6" sx={{ fontSize: 14, fontWeight: 600 }}>
                    {team.title}
                  </Typography>
                  <Typography variant="subtitle2">{team.members}</Typography>
                </Box>
              </Stack>
            );
          })}
        </Stack>
        <Typography
          component={Link}
          href="/apps/user-profile2/teams"
          variant="body2"
          color="primary"
          sx={{ fontWeight: 500, textDecoration: "none", display: "inline-block", mb: 2 }}
        >
          View all
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Stack spacing={2}>
          {STATS.map((stat) => {
            const StatIcon = stat.Icon;
            return (
              <Stack key={stat.label} direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <IconTile bgcolor={stat.bgcolor} color={stat.color} size={48}>
                  <StatIcon size={22} stroke={1.5} />
                </IconTile>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 400 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Stack>
            );
          })}
        </Stack>
      </Box>
    </BlankCard>
  );
}

function ComposerCard() {
  const [text, setText] = useState("");

  return (
    <BlankCard sx={{ border: "1px solid", borderColor: "divider" }}>
      <Box sx={{ p: "30px" }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2 }}>
          <Avatar src={PROFILE.avatar} alt={PROFILE.name} sx={{ width: 32, height: 32 }} />
          <TextField
            fullWidth
            variant="standard"
            placeholder="What's in your mind ?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            slotProps={{ input: { disableUnderline: true } }}
            sx={{ ml: 1 }}
          />
          <IconButton size="small">
            <IconSettings size={18} />
          </IconButton>
        </Stack>

        <Box sx={{ px: 3, py: 1, mt: 3, bgcolor: "grey.200", borderRadius: "18px" }}>
          <Stack direction="row" sx={{ alignItems: "center" }}>
            <Button color="inherit" startIcon={<IconPaperclip size={18} />} sx={{ textTransform: "none", gap: "5px" }}>
              Attachments
            </Button>
            <Button color="inherit" startIcon={<IconLink size={18} />} sx={{ textTransform: "none", gap: "5px" }}>
              Link
            </Button>
            <Button color="inherit" startIcon={<IconMoodSmile size={18} />} sx={{ textTransform: "none", gap: "5px" }}>
              Emoji
            </Button>
            <Button variant="contained" sx={{ ml: "auto" }} disabled={!text.trim()}>
              Post
            </Button>
          </Stack>
        </Box>
      </Box>
    </BlankCard>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <BlankCard sx={{ border: "1px solid", borderColor: "divider" }}>
      <Box sx={{ p: "30px" }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center", mb: 2 }}>
          <Avatar src={post.avatar} alt={post.name} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {post.name}
            </Typography>
            <Typography variant="caption" color="textSecondary">
              {post.time}
            </Typography>
          </Box>
          <IconButton size="small" sx={{ ml: "auto" }}>
            <IconSettings size={18} />
          </IconButton>
        </Stack>

        <Typography color="textSecondary" sx={{ mb: 2.5, lineHeight: 1.7 }}>
          {post.text}
        </Typography>

        {post.image && (
          <Box
            component="img"
            src={post.image}
            alt="Post"
            sx={{
              width: "100%",
              maxHeight: 360,
              objectFit: "cover",
              borderRadius: "12px",
              display: "block",
              mb: 2,
            }}
          />
        )}

        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Button color="inherit" startIcon={<IconHeart size={18} />} sx={{ textTransform: "none" }}>
            Like
          </Button>
          <Typography variant="body2">{post.likes}</Typography>
          <Button color="inherit" startIcon={<IconMessageCircle size={18} />} sx={{ textTransform: "none" }}>
            Comment
          </Button>
          <Typography variant="body2">{post.comments}</Typography>
          <Button color="inherit" startIcon={<IconShare size={18} />} sx={{ textTransform: "none" }}>
            Share
          </Button>
        </Stack>
      </Box>
    </BlankCard>
  );
}

function FeedsPanel() {
  const [feedTab, setFeedTab] = useState(0);

  return (
    <Stack spacing={3}>
      <Box>
        <Tabs
          value={feedTab}
          onChange={(_, v) => setFeedTab(v)}
          sx={{
            minHeight: 48,
            mb: 3,
            "& .MuiTabs-indicator": { display: "none" },
            "& .MuiTab-root": {
              textTransform: "none",
              minHeight: 48,
              color: "text.primary",
            },
            "& .MuiTab-root.Mui-selected": {
              bgcolor: "primary.main",
              color: "#fff !important",
              borderRadius: "8px",
            },
          }}
        >
          <Tab label="Feeds" />
          <Tab label="Timeline" />
        </Tabs>

        {feedTab === 0 ? (
          <Stack spacing={3}>
            <ComposerCard />
            {FEED.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </Stack>
        ) : (
          <BlankCard sx={{ border: "1px solid", borderColor: "divider" }}>
            <Box sx={{ p: 3 }}>
              <Typography color="textSecondary">No timeline events yet.</Typography>
            </Box>
          </BlankCard>
        )}
      </Box>
    </Stack>
  );
}

function SearchToolbar({
  title,
  count,
  placeholder,
  value,
  onChange,
}: {
  title: string;
  count: number;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{ alignItems: { sm: "center" }, mt: 2, mb: 3 }}
    >
      <Typography variant="h3" sx={{ fontWeight: 600 }}>
        {title}&nbsp;
        <Chip
          label={count}
          size="small"
          color="secondary"
          sx={{
            height: 24,
            fontWeight: 600,
            fontSize: "0.75rem",
          }}
        />
      </Typography>
      <Box sx={{ ml: { sm: "auto" }, width: { xs: "100%", sm: "auto" } }}>
        <TextField
          size="small"
          type="search"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <IconSearch size={14} />
                </InputAdornment>
              ),
            },
          }}
          sx={{ width: { xs: "100%", sm: 215 } }}
        />
      </Box>
    </Stack>
  );
}

function TeamsPanel() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState(TEAMS);
  const filtered = useMemo(
    () => items.filter((t) => t.name.toLowerCase().includes(q.toLowerCase())),
    [items, q]
  );

  return (
    <Box sx={{ mx: 3 }}>
      <SearchToolbar title="Teams" count={filtered.length} placeholder="Search Teams" value={q} onChange={setQ} />
      <Grid container spacing={3}>
        {filtered.map((person) => (
          <Grid key={person.id} size={{ xs: 12, lg: 4 }}>
            <BlankCard>
              <Box sx={{ p: "30px 30px 24px" }}>
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Avatar src={person.avatar} alt={person.name} sx={{ width: 40, height: 40 }} />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h6" noWrap sx={{ fontWeight: 600 }}>
                      {person.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="textPrimary"
                      sx={{ display: "flex", alignItems: "center", gap: "4px" }}
                    >
                      <IconMapPin size={14} />
                      {person.location}
                    </Typography>
                  </Box>
                  <Box sx={{ ml: "auto" }}>
                    <Button
                      size="small"
                      variant={person.followed ? "contained" : "outlined"}
                      color="primary"
                      onClick={() =>
                        setItems((prev) =>
                          prev.map((p) => (p.id === person.id ? { ...p, followed: !p.followed } : p))
                        )
                      }
                      sx={{ textTransform: "none", borderRadius: "25px", boxShadow: "none" }}
                    >
                      {person.followed ? "Followed" : "Follow"}
                    </Button>
                  </Box>
                </Stack>
              </Box>
            </BlankCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

function ProjectsPanel() {
  const [q, setQ] = useState("");
  const items = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          p.role.toLowerCase().includes(q.toLowerCase())
      ),
    [q]
  );

  return (
    <Box sx={{ mx: 3 }}>
      <SearchToolbar title="Projects" count={items.length} placeholder="Search Projects" value={q} onChange={setQ} />
      <Grid container spacing={3}>
        {items.map((person) => (
          <Grid key={person.id} size={{ xs: 12, lg: 4 }}>
            <BlankCard>
              <Box sx={{ p: "30px" }}>
                <Stack spacing={2} sx={{ alignItems: "center" }}>
                  <Avatar src={person.avatar} alt={person.name} sx={{ width: 80, height: 80 }} />
                  <Box sx={{ textAlign: "center" }}>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      {person.name}
                    </Typography>
                    <Typography variant="caption" color="textPrimary">
                      {person.role}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
              <Divider />
              <Box sx={{ bgcolor: "#F2F6FA", px: 2, py: 1, textAlign: "center" }}>
                {PROJECT_SOCIALS.map(({ Icon, color }) => (
                  <IconButton key={color} size="medium" aria-label="social link">
                    <Icon size={18} color={color} />
                  </IconButton>
                ))}
              </Box>
            </BlankCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

function ConnectionsPanel() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState(CONNECTIONS);
  const filtered = useMemo(
    () => items.filter((c) => c.name.toLowerCase().includes(q.toLowerCase())),
    [items, q]
  );

  return (
    <Box sx={{ mx: 3 }}>
      <SearchToolbar
        title="Connections"
        count={filtered.length}
        placeholder="Search Connections"
        value={q}
        onChange={setQ}
      />
      <Grid container spacing={3}>
        {filtered.map((person) => (
          <Grid key={person.id} size={{ xs: 12, sm: 6, lg: 4 }}>
            <BlankCard>
              <Box sx={{ p: 3 }}>
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Avatar src={person.avatar} alt={person.name} sx={{ width: 48, height: 48 }} />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {person.name}
                    </Typography>
                    <Typography variant="subtitle2" color="textSecondary">
                      {person.role}
                    </Typography>
                  </Box>
                  <Button
                    size="small"
                    variant={person.connected ? "outlined" : "contained"}
                    color="primary"
                    onClick={() =>
                      setItems((prev) =>
                        prev.map((p) => (p.id === person.id ? { ...p, connected: !p.connected } : p))
                      )
                    }
                    sx={{ textTransform: "none", borderRadius: "25px", whiteSpace: "nowrap" }}
                  >
                    {person.connected ? "Connected" : "Connect"}
                  </Button>
                </Stack>
              </Box>
            </BlankCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

function ProfileContent() {
  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 4 }}>
        <Box sx={{ ml: { lg: 3 } }}>
          <AboutCard />
        </Box>
      </Grid>
      <Grid size={{ xs: 12, lg: 8 }}>
        <Box sx={{ mr: { lg: 3 } }}>
          <FeedsPanel />
        </Box>
      </Grid>
    </Grid>
  );
}

export default function UserProfile2App({ tab }: { tab: ProfileTab }) {
  return (
    <Box>
      <ProfileHeader />
      {tab === "profile" && <ProfileContent />}
      {tab === "teams" && <TeamsPanel />}
      {tab === "projects" && <ProjectsPanel />}
      {tab === "connections" && <ConnectionsPanel />}
    </Box>
  );
}
