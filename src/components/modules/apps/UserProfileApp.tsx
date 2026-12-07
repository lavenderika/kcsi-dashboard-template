"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Fab,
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
  IconArticle,
  IconBrandDribbble,
  IconBrandFacebook,
  IconBrandTwitter,
  IconBrandYoutube,
  IconBriefcase,
  IconChevronLeft,
  IconChevronRight,
  IconDeviceDesktop,
  IconDotsVertical,
  IconFileDescription,
  IconHeart,
  IconMapPin,
  IconMessageCircle,
  IconPhoto,
  IconSearch,
  IconShare,
  IconMail,
  IconUserCheck,
  IconUserCircle,
  IconUserPlus,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

const PROFILE = {
  name: "Mathew Anderson",
  role: "Designer",
  avatar: "/images/profile/user-1.jpg",
  cover: "/images/backgrounds/profilebg.jpg",
  bio: "Hello, I am Mathew Anderson. I love making websites and graphics. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  education: "Sir, P P Institute Of Science",
  email: "xyzjonathan@gmail.com",
  website: "www.xyz.com",
  location: "Newyork, USA – 100001",
  stats: [
    { label: "Posts", value: "938", icon: IconFileDescription },
    { label: "Followers", value: "3,586", icon: IconUserPlus },
    { label: "Following", value: "2,659", icon: IconUserCheck },
  ],
};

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

const PHOTO_PAGES = [
  AVATARS.slice(0, 9),
  [...AVATARS.slice(1), AVATARS[0]].slice(0, 9),
];

type Comment = {
  id: number;
  name: string;
  avatar: string;
  time: string;
  text: string;
  likes?: number;
  replies?: number;
};

type Post = {
  id: number;
  name: string;
  avatar: string;
  time: string;
  text: string;
  image?: string;
  likes: number;
  comments: number;
  replies?: Comment[];
};

type Person = {
  id: number;
  name: string;
  avatar: string;
  location?: string;
  role?: string;
  followed?: boolean;
};

const FEED: Post[] = [
  {
    id: 1,
    name: "Macky Dawn",
    avatar: "/images/profile/user-3.png",
    time: "15 min ago",
    text: "Men ine furiwnit viduvu obofniw nusfesi pivofes at gunloar he cole zafe zussiz upe hos nuhacniz famujud. Powbigjuz hohkaco ujopino iwu rikzenu vair zet vepbe pe nuvej fiuvzes rahot geg pusohmez avu gu.",
    image: "/images/products/s1.jpg",
    likes: 67,
    comments: 2,
    replies: [
      {
        id: 11,
        name: "Deran Mac",
        avatar: "/images/profile/user-8.jpg",
        time: "8 min ago",
        text: "Ge birah nugfevah nikimvuh jof nug canitjo bukjur tokurag fol zep vikel jopenuco bejha ovde vusisboz. Cuntezwi raf je obazre goela diso pilogra colikah tator juznob turukzoz ma fij ejahapjun coze hedef aho daftur.",
        likes: 55,
        replies: 0,
      },
      {
        id: 12,
        name: "Jonathan Bg",
        avatar: "/images/profile/user-2.png",
        time: "5 min ago",
        text: "Gesof oginu il tuflemu gisbaf ta nouzni ug hofoznih wudokuta vo kaz rim lutcu. Hacor wehbagun hire iki iho zaf epasahok nijtuh ezefeh bioba kakcochog hid cetwujer.",
        likes: 68,
        replies: 1,
      },
    ],
  },
  {
    id: 2,
    name: "Carry minati",
    avatar: "/images/profile/user-6.jpg",
    time: "just now",
    text: "Zu raj ke iraopada cirmib bilbisos pe notnagrek buebfo rik bucnivsa si azasa hoci uwiven ivsaz ma nif. Hebu lab hutcoptu unuto bifzi fe okiviblip napkebhub la sevuj bimromejo pi itdivah.",
    image: "/images/products/s2.jpg",
    likes: 1,
    comments: 0,
    replies: [
      {
        id: 21,
        name: "Carry Minati",
        avatar: "/images/profile/user-6.jpg",
        time: "now",
        text: "To ceruprov fonmuz isi abi udna luekida peref woczaw genojdul utinajicu wi obfotu tazuzcag vivutafu huhit ir nicujob. Molajjuf eh ofi job timgemsof mupew cizelid zo waikfaf weveho fetdape lak.",
        likes: 1,
        replies: 0,
      },
    ],
  },
  {
    id: 3,
    name: "Genelia Desouza",
    avatar: "/images/profile/user-4.png",
    time: "15 min ago",
    text: "Awe jalalcu bu wowi upbevju taogi bi wa fefvohug gup pekpe be liwotu hecuvad mopfel bozu tugarge. Zoic libelji vukuz sufe dogjibwi posejlo roc pefale zek racip ube hihpijer bude wefa ahdu ep isazo.",
    image: "/images/products/s4.jpg",
    likes: 320,
    comments: 1,
    replies: [
      {
        id: 31,
        name: "Ritesh Deshmukh",
        avatar: "/images/profile/user-10.jpg",
        time: "15 min ago",
        text: "Waseguzas nunzi tafafi zefuos ta kico me nik mi ebuenefuk ke davaz soprupug bizsu fihejzu wudilupa haf. Gava holocmat belol let ica vodfeh ubeniha haz jertu ehezekut ol ba meberjad gethodlop po bol jiltef.",
        likes: 65,
        replies: 0,
      },
      {
        id: 32,
        name: "Himesh R",
        avatar: "/images/profile/user-5.png",
        time: "15 min ago",
        text: "Cebmo onowecdep orawog mowokfaj wu jiici dauhiizu ofvaw polsew mowmu fuj lagguju. Ezole loplera tafuubo nehwun dak ajerop fe nasfalgi mus tov geswen wucis.",
        likes: 129,
        replies: 0,
      },
    ],
  },
];

const FOLLOWERS: Person[] = [
  { id: 1, name: "Ernest Rios", location: "Luxembourg", avatar: AVATARS[9], followed: false },
  { id: 2, name: "Devin Aguilar", location: "Serbia", avatar: AVATARS[1], followed: false },
  { id: 3, name: "Cornelia Palmer", location: "Madagascar", avatar: AVATARS[2], followed: false },
  { id: 4, name: "Charles Wolfe", location: "Northern Mariana Islands", avatar: AVATARS[3], followed: false },
  { id: 5, name: "Don Alexander", location: "Samoa", avatar: AVATARS[4], followed: false },
  { id: 6, name: "Lily Rivera", location: "Saint Helena, Ascension and Tristan da Cunha", avatar: AVATARS[5], followed: false },
  { id: 7, name: "Jesse Rhodes", location: "Niue", avatar: AVATARS[6], followed: true },
  { id: 8, name: "Maude Reynolds", location: "Romania", avatar: AVATARS[7], followed: true },
  { id: 9, name: "Johanna Fowler", location: "Nicaragua", avatar: AVATARS[8], followed: false },
  { id: 10, name: "Christina Ortiz", location: "Oman", avatar: AVATARS[9], followed: true },
  { id: 11, name: "Tommy Scott", location: "India", avatar: AVATARS[0], followed: false },
  { id: 12, name: "Frances Harrington", location: "Italy", avatar: AVATARS[1], followed: true },
  { id: 13, name: "Lenora Cook", location: "Western Sahara", avatar: AVATARS[2], followed: false },
  { id: 14, name: "Ryan Figueroa", location: "Myanmar", avatar: AVATARS[3], followed: false },
  { id: 15, name: "Ophelia Rivera", location: "Sint Maarten (Dutch part)", avatar: AVATARS[4], followed: true },
  { id: 16, name: "Maggie Weaver", location: "Czechia", avatar: AVATARS[5], followed: false },
  { id: 17, name: "Genevieve Ortega", location: "Israel", avatar: AVATARS[6], followed: true },
  { id: 18, name: "Lena Bowman", location: "Virgin Islands (British)", avatar: AVATARS[7], followed: true },
  { id: 19, name: "Nettie Vaughn", location: "Cameroon", avatar: AVATARS[8], followed: true },
  { id: 20, name: "Nicholas Howard", location: "Angola", avatar: AVATARS[9], followed: true },
];

const FRIENDS: Person[] = [
  { id: 1, name: "Ernest Rios", role: "Network Operator", avatar: AVATARS[9] },
  { id: 2, name: "Devin Aguilar", role: "Construction Manager", avatar: AVATARS[1] },
  { id: 3, name: "Cornelia Palmer", role: "Bankruptcy Attorney", avatar: AVATARS[2] },
  { id: 4, name: "Charles Wolfe", role: "Purchasing Agent", avatar: AVATARS[3] },
  { id: 5, name: "Don Alexander", role: "Stress Reduction Specialist", avatar: AVATARS[4] },
  { id: 6, name: "Lily Rivera", role: "Hospital Administrator", avatar: AVATARS[5] },
  { id: 7, name: "Jesse Rhodes", role: "Diversity Manager", avatar: AVATARS[6] },
  { id: 8, name: "Maude Reynolds", role: "Statistician", avatar: AVATARS[7] },
  { id: 9, name: "Johanna Fowler", role: "Mathematician", avatar: AVATARS[8] },
  { id: 10, name: "Christina Ortiz", role: "Research Specialist", avatar: AVATARS[0] },
  { id: 11, name: "Tommy Scott", role: "Financier", avatar: AVATARS[1] },
  { id: 12, name: "Frances Harrington", role: "Acquisition Analyst", avatar: AVATARS[2] },
  { id: 13, name: "Lenora Cook", role: "Compensation Analyst", avatar: AVATARS[3] },
  { id: 14, name: "Ryan Figueroa", role: "Radiology Manager", avatar: AVATARS[4] },
  { id: 15, name: "Ophelia Rivera", role: "Account Executive", avatar: AVATARS[5] },
  { id: 16, name: "Maggie Weaver", role: "Project Manager", avatar: AVATARS[6] },
  { id: 17, name: "Genevieve Ortega", role: "Chemist", avatar: AVATARS[7] },
  { id: 18, name: "Lena Bowman", role: "Merchandiser", avatar: AVATARS[8] },
  { id: 19, name: "Nettie Vaughn", role: "Real Estate Broker", avatar: AVATARS[9] },
  { id: 20, name: "Nicholas Howard", role: "Engineer Technician", avatar: AVATARS[0] },
];

const GALLERY = [
  { id: 1, title: "Unfozi cihecton ap.jpg", date: "Fri, Nov 27, 2026", src: "/images/products/s1.jpg" },
  { id: 2, title: "Dare bulver jiecibek.jpg", date: "Fri, Nov 27, 2026", src: "/images/products/s2.jpg" },
  { id: 3, title: "Ceb tin ha.jpg", date: "Fri, Nov 27, 2026", src: "/images/products/s3.jpg" },
  { id: 4, title: "Sevjatrer ci oc.jpg", date: "Fri, Nov 27, 2026", src: "/images/products/s4.jpg" },
  { id: 5, title: "Lintatju faun roug.jpg", date: "Fri, Nov 27, 2026", src: "/images/products/s5.jpg" },
  { id: 6, title: "Ki ejfot suwtop.jpg", date: "Sat, Nov 28, 2026", src: "/images/products/s6.jpg" },
  { id: 7, title: "Enes jere wujik.jpg", date: "Sun, Nov 29, 2026", src: "/images/products/s7.jpg" },
  { id: 8, title: "Ligzihu sorot juzip.jpg", date: "Mon, Nov 30, 2026", src: "/images/products/s8.jpg" },
  { id: 9, title: "Unu haffal jego.jpg", date: "Tue, Dec 1, 2026", src: "/images/products/s9.jpg" },
  { id: 10, title: "De burnovri of.jpg", date: "Wed, Dec 2, 2026", src: "/images/products/s10.jpg" },
  { id: 11, title: "Nitrawo nuag nozcieb.jpg", date: "Thu, Dec 3, 2026", src: "/images/products/s11.jpg" },
  { id: 12, title: "Joghiv tidtog pa.jpg", date: "Fri, Dec 4, 2026", src: "/images/products/s12.jpg" },
];

const TAB_ROUTES = [
  { label: "Profile", href: "/apps/user-profile/profile", icon: IconUserCircle },
  { label: "Followers", href: "/apps/user-profile/followers", icon: IconHeart },
  { label: "Friends", href: "/apps/user-profile/friends", icon: IconUserCircle },
  { label: "Gallery", href: "/apps/user-profile/gallery", icon: IconPhoto },
];

const SOCIAL = [
  { color: "#1877F2", Icon: IconBrandFacebook },
  { color: "#1DA1F2", Icon: IconBrandTwitter },
  { color: "#EA4C89", Icon: IconBrandDribbble },
  { color: "#CD201F", Icon: IconBrandYoutube },
];

function ProfileHeader() {
  const pathname = usePathname();
  const tabIndex = Math.max(
    0,
    TAB_ROUTES.findIndex((t) => pathname?.startsWith(t.href))
  );

  return (
    <BlankCard>
      <Box
        component="img"
        src={PROFILE.cover}
        alt="Profile cover"
        sx={{
          width: "100%",
          height: { xs: 160, sm: 220, md: 260 },
          objectFit: "cover",
          display: "block",
          borderTopLeftRadius: "18px",
          borderTopRightRadius: "18px",
        }}
      />

      <Grid
        container
        columnSpacing={0}
        rowSpacing={0}
        sx={{
          px: { xs: 2, md: 3 },
          pb: 0,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Grid size={{ xs: 12, md: 5, lg: 4 }} sx={{ order: { xs: 2, md: 2, lg: 1 } }}>
          <Stack direction="row" sx={{ my: "24px", gap: "48px", justifyContent: "center" }}>
            {PROFILE.stats.map((s) => {
              const StatIcon = s.icon;
              return (
                <Box key={s.label} sx={{ textAlign: "center" }}>
                  <Typography variant="body1" color="textPrimary" sx={{ lineHeight: 1, mb: 0 }}>
                    <StatIcon size={20} stroke={2} />
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 600 }}>
                    {s.value}
                  </Typography>
                  <Typography color="textPrimary" variant="h6" sx={{ fontWeight: 400 }}>
                    {s.label}
                  </Typography>
                </Box>
              );
            })}
          </Stack>
        </Grid>

        <Grid
          size={{ xs: 12, md: 12, lg: 4 }}
          sx={{ order: { xs: 1, md: 1, lg: 2 }, textAlign: "center" }}
        >
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mt: "-85px" }}>
            <Box
              sx={{
                backgroundImage: "linear-gradient(#50b2fc, #f44c66)",
                borderRadius: "50%",
                width: 110,
                height: 110,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
              }}
            >
              <Avatar
                src={PROFILE.avatar}
                alt={PROFILE.name}
                sx={{ width: 100, height: 100, border: "4px solid #fff" }}
              />
            </Box>
          </Box>
          <Box sx={{ mt: "8px" }}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              {PROFILE.name}
            </Typography>
            <Typography color="textSecondary" variant="h6" sx={{ fontWeight: 400 }}>
              {PROFILE.role}
            </Typography>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 7, lg: 4 }} sx={{ order: { xs: 3, md: 3, lg: 3 } }}>
          <Stack
            direction="row"
            useFlexGap
            sx={{
              my: "16px",
              gap: "16px",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {SOCIAL.map(({ color, Icon }) => (
              <Fab
                key={color}
                size="small"
                sx={{
                  bgcolor: color,
                  color: "#fff",
                  width: 30,
                  height: 30,
                  minHeight: 30,
                  boxShadow: "none",
                  "&:hover": { bgcolor: color },
                }}
              >
                <Icon size={14} />
              </Fab>
            ))}
            <Button variant="contained" color="primary">
              Add To Story
            </Button>
          </Stack>
        </Grid>
      </Grid>

      <Box sx={{ bgcolor: "grey.100", display: "flex", justifyContent: "flex-end" }}>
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
              px: "16px",
            },
            "& .MuiTab-icon": { marginRight: "8px !important", marginBottom: "0 !important" },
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
    </BlankCard>
  );
}

function IntroCard() {
  const rows = [
    { icon: IconBriefcase, text: PROFILE.education },
    { icon: IconMail, text: PROFILE.email },
    { icon: IconDeviceDesktop, text: PROFILE.website },
    { icon: IconMapPin, text: PROFILE.location },
  ];

  return (
    <BlankCard sx={{ border: "1px solid", borderColor: "divider" }}>
      <Box sx={{ pt: "30px", px: "30px", pb: "24px" }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: "16px" }}>
          Introduction
        </Typography>
        <Typography
          variant="subtitle2"
          color="textSecondary"
          sx={{ fontWeight: 400, mb: "16px", lineHeight: 1.7 }}
        >
          {PROFILE.bio}
        </Typography>
        {rows.map((r, i) => {
          const RowIcon = r.icon;
          const isLast = i === rows.length - 1;
          return (
            <Stack
              key={r.text}
              direction="row"
              sx={{ gap: "16px", mb: isLast ? "8px" : "24px", alignItems: "center" }}
            >
              <Box sx={{ display: "flex", color: "text.secondary", flexShrink: 0 }}>
                <RowIcon size={21} stroke={1.5} />
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 400 }}>
                {r.text}
              </Typography>
            </Stack>
          );
        })}
      </Box>
    </BlankCard>
  );
}

function PhotosCard() {
  const [page, setPage] = useState(0);
  const photos = PHOTO_PAGES[page] ?? PHOTO_PAGES[0];

  return (
    <BlankCard sx={{ border: "1px solid", borderColor: "divider" }}>
      <Box sx={{ p: "30px" }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: "16px" }}>
          Photos
        </Typography>
        <Grid container spacing={2}>
          {photos.map((src, i) => (
            <Grid key={`${src}-${i}`} size={4}>
              <Box
                component="img"
                src={src}
                alt={`Photo ${i + 1}`}
                sx={{
                  width: "100%",
                  aspectRatio: "1",
                  objectFit: "cover",
                  borderRadius: "12px",
                  display: "block",
                }}
              />
            </Grid>
          ))}
        </Grid>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ mt: 3, justifyContent: "center", alignItems: "center" }}
        >
          <IconButton size="small" disabled={page === 0} onClick={() => setPage((p) => Math.max(0, p - 1))}>
            <IconChevronLeft size={18} />
          </IconButton>
          <Box sx={{ width: 32, height: 6, borderRadius: 99, bgcolor: "primary.main" }} />
          <IconButton
            size="small"
            disabled={page >= PHOTO_PAGES.length - 1}
            onClick={() => setPage((p) => Math.min(PHOTO_PAGES.length - 1, p + 1))}
          >
            <IconChevronRight size={18} />
          </IconButton>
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
        <TextField
          fullWidth
          multiline
          minRows={3}
          placeholder="Share your thoughts"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Stack
          direction="row"
          useFlexGap
          sx={{ gap: "8px", mt: "16px", alignItems: "center", flexWrap: "wrap" }}
        >
          <Fab
            size="small"
            color="primary"
            sx={{ width: 30, height: 30, minHeight: 30, boxShadow: "none" }}
          >
            <IconPhoto size={16} />
          </Fab>
          <Button
            color="inherit"
            sx={{ textTransform: "none", minWidth: 0, px: 0, fontWeight: 400 }}
          >
            Photo / Video
          </Button>
          <Fab
            size="small"
            color="secondary"
            sx={{ width: 30, height: 30, minHeight: 30, boxShadow: "none" }}
          >
            <IconArticle size={16} />
          </Fab>
          <Button
            color="inherit"
            sx={{ textTransform: "none", minWidth: 0, px: 0, fontWeight: 400 }}
          >
            Article
          </Button>
          <Button variant="contained" sx={{ ml: "auto" }} disabled={!text.trim()}>
            Post
          </Button>
        </Stack>
      </Box>
    </BlankCard>
  );
}

function CommentBox({ comment }: { comment: Comment }) {
  return (
    <BlankCard sx={{ border: "1px solid", borderColor: "divider", mt: 2.5 }}>
      <Box sx={{ p: 2.5 }}>
        <Stack direction="row" spacing={2.5} sx={{ alignItems: "flex-start" }}>
          <Avatar src={comment.avatar} alt={comment.name} sx={{ width: 40, height: 40 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack
              direction="row"
              spacing={1.5}
              useFlexGap
              sx={{ alignItems: "baseline", flexWrap: "wrap" }}
            >
              <Typography sx={{ fontWeight: 600 }}>{comment.name}</Typography>
              <Typography variant="caption" color="textSecondary">
                {comment.time}
              </Typography>
            </Stack>
            <Typography variant="body2" color="textSecondary" sx={{ mt: 1, lineHeight: 1.6 }}>
              {comment.text}
            </Typography>
            <Stack direction="row" spacing={2.5} sx={{ alignItems: "center", mt: 1.5 }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <IconHeart size={16} />
                <Typography variant="body2">{comment.likes ?? 0}</Typography>
              </Stack>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <IconMessageCircle size={16} />
                <Typography variant="body2">{comment.replies ?? 0}</Typography>
              </Stack>
            </Stack>
          </Box>
        </Stack>
      </Box>
    </BlankCard>
  );
}

function PostCard({ post }: { post: Post }) {
  const [comment, setComment] = useState("");

  return (
    <BlankCard sx={{ border: "1px solid", borderColor: "divider" }}>
      <Box sx={{ p: "30px" }}>
        <Stack direction="row" spacing={2.5} sx={{ alignItems: "center", mb: 2.5 }}>
          <Avatar src={post.avatar} alt={post.name} />
          <Box>
            <Typography sx={{ fontWeight: 600 }}>{post.name}</Typography>
            <Typography variant="caption" color="textSecondary">
              {post.time}
            </Typography>
          </Box>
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
              mb: 2.5,
            }}
          />
        )}

        <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <IconButton size="small" color="primary">
              <IconHeart size={18} />
            </IconButton>
            <Typography>{post.likes}</Typography>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <IconButton size="small">
              <IconMessageCircle size={18} />
            </IconButton>
            <Typography>{post.comments}</Typography>
          </Stack>
          <IconButton size="small" sx={{ ml: "auto" }}>
            <IconShare size={18} />
          </IconButton>
        </Stack>

        {post.replies?.map((c) => (
          <CommentBox key={c.id} comment={c} />
        ))}

        <Stack direction="row" spacing={2} sx={{ alignItems: "center", mt: 2.5 }}>
          <Avatar src={PROFILE.avatar} sx={{ width: 40, height: 40 }} />
          <TextField
            fullWidth
            size="small"
            placeholder="Comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <Button variant="contained" size="small" disabled={!comment.trim()}>
                      Comment
                    </Button>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Stack>
      </Box>
    </BlankCard>
  );
}

function ProfileTabContent() {
  const posts = useMemo(() => FEED, []);

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 4 }}>
        <Stack spacing={3}>
          <IntroCard />
          <PhotosCard />
        </Stack>
      </Grid>
      <Grid size={{ xs: 12, lg: 8 }}>
        <Stack spacing={3}>
          <ComposerCard />
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </Stack>
      </Grid>
    </Grid>
  );
}

function PeopleToolbar({
  title,
  count,
  placeholder,
  query,
  onQuery,
}: {
  title: string;
  count: number;
  placeholder: string;
  query: string;
  onQuery: (v: string) => void;
}) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{
        alignItems: { xs: "stretch", sm: "center" },
        justifyContent: "space-between",
        mb: 3,
      }}
    >
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Typography variant="h3" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Chip label={count} size="small" color="secondary" sx={{ fontWeight: 600 }} />
      </Stack>
      <TextField
        size="small"
        placeholder={placeholder}
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        sx={{ minWidth: { sm: 260 } }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <IconSearch size={18} />
              </InputAdornment>
            ),
          },
        }}
      />
    </Stack>
  );
}

function FollowersTabContent() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(FOLLOWERS);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (p) => p.name.toLowerCase().includes(q) || p.location?.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <Box>
      <PeopleToolbar
        title="Followers"
        count={filtered.length}
        placeholder="Search Followers"
        query={query}
        onQuery={setQuery}
      />
      <Grid container spacing={3}>
        {filtered.map((person) => (
          <Grid key={person.id} size={{ xs: 12, lg: 6 }}>
            <BlankCard sx={{ border: "1px solid", borderColor: "divider" }}>
              <Box sx={{ p: "30px" }}>
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Avatar src={person.avatar} alt={person.name} sx={{ width: 48, height: 48 }} />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="h6" noWrap sx={{ fontWeight: 600 }}>
                      {person.name}
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={0.75}
                      sx={{ alignItems: "center", mt: 0.5, color: "text.secondary" }}
                    >
                      <IconMapPin size={14} stroke={1.5} />
                      <Typography variant="caption" noWrap>
                        {person.location}
                      </Typography>
                    </Stack>
                  </Box>
                  <Button
                    variant={person.followed ? "contained" : "outlined"}
                    color="primary"
                    size="small"
                    onClick={() =>
                      setItems((prev) =>
                        prev.map((p) => (p.id === person.id ? { ...p, followed: !p.followed } : p))
                      )
                    }
                    sx={{ flexShrink: 0, minWidth: 88 }}
                  >
                    {person.followed ? "Followed" : "Follow"}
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

function FriendsTabContent() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FRIENDS;
    return FRIENDS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.role?.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <Box>
      <PeopleToolbar
        title="Friends"
        count={filtered.length}
        placeholder="Search Friends"
        query={query}
        onQuery={setQuery}
      />
      <Grid container spacing={3}>
        {filtered.map((person) => (
          <Grid key={person.id} size={{ xs: 12, sm: 6, lg: 4 }}>
            <BlankCard sx={{ border: "1px solid", borderColor: "divider" }}>
              <Box sx={{ p: "30px", pb: 2 }}>
                <Stack spacing={2} sx={{ alignItems: "center", textAlign: "center" }}>
                  <Avatar src={person.avatar} alt={person.name} sx={{ width: 80, height: 80 }} />
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      {person.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="textSecondary"
                      sx={{ display: "block", mt: 0.75 }}
                    >
                      {person.role}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
              <Divider />
              <Stack direction="row" spacing={0.5} sx={{ py: 1.5, justifyContent: "center" }}>
                {SOCIAL.map(({ color, Icon }) => (
                  <IconButton key={color} size="medium">
                    <Icon size={18} color={color} />
                  </IconButton>
                ))}
              </Stack>
            </BlankCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

function GalleryTabContent() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GALLERY;
    return GALLERY.filter((g) => g.title.toLowerCase().includes(q) || g.date.toLowerCase().includes(q));
  }, [query]);

  return (
    <Box>
      <PeopleToolbar
        title="Gallery"
        count={filtered.length}
        placeholder="Search Gallery"
        query={query}
        onQuery={setQuery}
      />
      <Grid container spacing={3}>
        {filtered.map((item) => (
          <Grid key={item.id} size={{ xs: 12, sm: 6, lg: 4 }}>
            <BlankCard sx={{ border: "1px solid", borderColor: "divider", overflow: "hidden" }}>
              <Box
                component="img"
                src={item.src}
                alt={item.title}
                sx={{
                  width: "100%",
                  height: 220,
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <Box sx={{ p: "24px" }}>
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "flex-start", justifyContent: "space-between" }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h6" noWrap sx={{ fontWeight: 600 }}>
                      {item.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="textSecondary"
                      sx={{ display: "block", mt: 1 }}
                    >
                      {item.date}
                    </Typography>
                  </Box>
                  <IconButton size="small" sx={{ mt: -0.5 }}>
                    <IconDotsVertical size={16} />
                  </IconButton>
                </Stack>
              </Box>
            </BlankCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export type UserProfileTab = "profile" | "followers" | "friends" | "gallery";

export default function UserProfileApp({ tab = "profile" }: { tab?: UserProfileTab }) {
  return (
    <Stack spacing={3}>
      <ProfileHeader />
      {tab === "profile" && <ProfileTabContent />}
      {tab === "followers" && <FollowersTabContent />}
      {tab === "friends" && <FriendsTabContent />}
      {tab === "gallery" && <GalleryTabContent />}
    </Stack>
  );
}
