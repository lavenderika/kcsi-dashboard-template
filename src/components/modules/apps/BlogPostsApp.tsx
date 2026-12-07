"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  CardContent,
  Chip,
  Divider,
  Grid,
  Pagination,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  IconCircle,
  IconClock,
  IconEye,
  IconMessage2,
  IconMessageCircle2,
  IconPoint,
  IconQuote,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

type BlogPost = {
  id: number;
  title: string;
  category: string;
  cover: string;
  avatar: string;
  views: string;
  comments: string;
  date: string;
  readTime: string;
  featured?: boolean;
};

const POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Garmins Instinct Crossover is a rugged hybrid smartwatch",
    category: "Gadget",
    cover: "/images/products/product-1.jpg",
    avatar: "/images/profile/user-1.png",
    views: "6,500",
    comments: "3",
    date: "Sat, Nov 28",
    readTime: "2 min Read",
    featured: true,
  },
  {
    id: 2,
    title: "After Twitter Staff Cuts, Survivors Face 'Radio Silence'",
    category: "Health",
    cover: "/images/products/product-2.jpg",
    avatar: "/images/profile/user-2.png",
    views: "3,750",
    comments: "38",
    date: "Fri, Nov 27",
    readTime: "2 min Read",
    featured: true,
  },
  {
    id: 3,
    title: "Apple is bringing AI to your iPhone this fall",
    category: "Gadget",
    cover: "/images/products/product-3.jpg",
    avatar: "/images/profile/user-3.png",
    views: "6,950",
    comments: "12",
    date: "Mon, Nov 23",
    readTime: "2 min Read",
  },
  {
    id: 4,
    title: "As yen tumbles, gadget-loving Japan goes for secondhand iPhones",
    category: "Social",
    cover: "/images/products/product-4.jpg",
    avatar: "/images/profile/user-4.png",
    views: "2,250",
    comments: "15",
    date: "Sun, Nov 22",
    readTime: "2 min Read",
  },
  {
    id: 5,
    title: "Intel loses bid to revive antitrust case against patent foe Fortress",
    category: "Lifestyle",
    cover: "/images/products/product-1.jpg",
    avatar: "/images/profile/user-5.png",
    views: "1,250",
    comments: "8",
    date: "Sat, Nov 21",
    readTime: "2 min Read",
  },
];

function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <BlankCard>
      <Box
        component={Link}
        href="/apps/blog/detail"
        sx={{
          position: "relative",
          display: "block",
          height: { xs: 280, md: 360 },
          borderRadius: "18px",
          overflow: "hidden",
          backgroundImage: `url(${post.cover})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          textDecoration: "none",
          color: "#fff",
          transition: "transform .15s ease",
          "&:hover": { transform: "scale(1.01)" },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(17,28,45,.15) 0%, rgba(17,28,45,.75) 100%)",
          }}
        />
        <Stack
          direction="row"
          sx={{
            position: "absolute",
            top: 20,
            left: 20,
            right: 20,
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 1,
          }}
        >
          <Avatar src={post.avatar} sx={{ width: 40, height: 40 }} />
          <Chip
            label={post.category}
            size="small"
            sx={{
              bgcolor: "primary.main",
              color: "#fff",
              fontWeight: 600,
              borderRadius: "16px",
              height: 24,
            }}
          />
        </Stack>
        <Box
          sx={{
            position: "absolute",
            left: 20,
            right: 20,
            bottom: 20,
            zIndex: 1,
          }}
        >
          <Typography
            variant="h4"
            fontWeight={600}
            sx={{
              color: "#fff",
              mb: 1.5,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {post.title}
          </Typography>
          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", alignItems: "center" }}
          >
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                <IconEye size={16} />
                <Typography variant="body2">{post.views}</Typography>
              </Stack>
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                <IconMessageCircle2 size={16} />
                <Typography variant="body2">{post.comments}</Typography>
              </Stack>
            </Stack>
            <Typography variant="body2">{post.date}</Typography>
          </Stack>
        </Box>
      </Box>
    </BlankCard>
  );
}

function StandardCard({ post }: { post: BlogPost }) {
  return (
    <BlankCard>
      <Box sx={{ position: "relative" }}>
        <Box
          component={Link}
          href="/apps/blog/detail"
          sx={{ display: "block", textDecoration: "none" }}
        >
          <Box
            component="img"
            src={post.cover}
            alt={post.title}
            sx={{
              width: "100%",
              height: 220,
              objectFit: "cover",
              display: "block",
              borderTopLeftRadius: "18px",
              borderTopRightRadius: "18px",
            }}
          />
        </Box>
        <Chip
          icon={<IconClock size={14} />}
          label={post.readTime}
          size="small"
          sx={{
            position: "absolute",
            right: 16,
            bottom: 16,
            bgcolor: "rgba(255,255,255,.92)",
            color: "text.primary",
            fontWeight: 600,
            borderRadius: "16px",
            height: 28,
            "& .MuiChip-icon": { color: "text.secondary", ml: 0.75 },
          }}
        />
      </Box>

      <CardContent sx={{ pt: 0, pb: 2.5, px: 2.5 }}>
        <Avatar
          src={post.avatar}
          sx={{
            width: 40,
            height: 40,
            mt: -2.5,
            mb: 1.5,
            border: "3px solid",
            borderColor: "background.paper",
          }}
        />
        <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 0.75 }}>
          {post.category}
        </Typography>
        <Typography
          component={Link}
          href="/apps/blog/detail"
          variant="h5"
          fontWeight={600}
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textDecoration: "none",
            color: "text.primary",
            mb: 2,
            minHeight: 56,
            "&:hover": { color: "primary.main" },
          }}
        >
          {post.title}
        </Typography>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", color: "text.secondary" }}>
              <IconEye size={16} />
              <Typography variant="body2">{post.views}</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", color: "text.secondary" }}>
              <IconMessageCircle2 size={16} />
              <Typography variant="body2">{post.comments}</Typography>
            </Stack>
          </Stack>
          <Typography variant="body2" color="textSecondary">
            {post.date}
          </Typography>
        </Stack>
      </CardContent>
    </BlankCard>
  );
}

const DETAIL_COMMENTS = [
  {
    id: 1,
    name: "Jenny Wilson",
    avatar: "/images/profile/user-2.png",
    time: "1 hour ago",
    text: "Great article — the hybrid smartwatch framing is spot on for outdoor users.",
  },
  {
    id: 2,
    name: "Robert Fox",
    avatar: "/images/profile/user-3.png",
    time: "3 hours ago",
    text: "Would love a follow-up comparing battery life across rugged models.",
  },
];

function BlogDetailHeader() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        flexDirection: { xs: "column", sm: "row" },
        gap: 1.5,
        bgcolor: "background.paper",
        borderRadius: "13px",
        px: { xs: 2.5, sm: 3 },
        py: 2.5,
        mb: 3,
        boxShadow: (t) =>
          t.palette.mode === "dark"
            ? "0 2px 6px rgba(0,0,0,.35)"
            : "0 2px 6px rgba(37,83,185,.1)",
      }}
    >
      <Typography variant="h4" fontWeight={600}>
        Blog Detail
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
          "& .MuiBreadcrumbs-ol": { alignItems: "center" },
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
        <Typography
          component={Link}
          href="/apps/blog/post"
          color="textPrimary"
          sx={{ textDecoration: "none" }}
        >
          Blog
        </Typography>
        <Typography color="textPrimary">Blog post</Typography>
      </Breadcrumbs>
    </Box>
  );
}

function BlogDetailView() {
  const post = {
    ...POSTS[0],
    title: "Streaming video way before it was cool, go dark tomorrow",
    category: "Gadget",
    cover: "/images/products/product-1.jpg",
    avatar: "/images/profile/user-1.png",
    views: "6,500",
    comments: String(DETAIL_COMMENTS.length),
    date: "Sat, Nov 28",
    readTime: "2 min Read",
  };
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(DETAIL_COMMENTS);

  const handlePostComment = () => {
    const text = comment.trim();
    if (!text) return;
    setComments((prev) => [
      {
        id: Date.now(),
        name: "You",
        avatar: "/images/profile/user-1.png",
        time: "Just now",
        text,
      },
      ...prev,
    ]);
    setComment("");
  };

  return (
    <Box>
      <BlogDetailHeader />

      <BlankCard>
        <Box
          component="img"
          src={post.cover}
          alt={post.title}
          sx={{
            width: "100%",
            height: { xs: 240, md: 440 },
            objectFit: "cover",
            display: "block",
          }}
        />

        <CardContent sx={{ p: "30px !important" }}>
          <Stack direction="row" sx={{ mt: "-45px", alignItems: "flex-start" }}>
            <Avatar
              src={post.avatar}
              alt="author"
              sx={{ width: 40, height: 40 }}
            />
            <Chip
              label={post.readTime}
              size="small"
              sx={{
                ml: "auto",
                mt: "-21px",
                bgcolor: "#fff",
                fontWeight: 600,
                fontSize: "0.75rem",
                height: 24,
                boxShadow: "0 2px 6px rgba(37,83,185,.1)",
              }}
            />
          </Stack>

          <Chip
            label={post.category}
            size="small"
            sx={{
              mt: 2,
              fontWeight: 600,
              fontSize: "0.75rem",
              height: 24,
            }}
          />

          <Box sx={{ my: 3 }}>
            <Typography
              variant="h1"
              gutterBottom
              sx={{
                fontWeight: 600,
                fontSize: { xs: "1.75rem", md: "2.25rem" },
                lineHeight: { xs: "2.25rem", md: "2.75rem" },
                mb: 0.35,
              }}
            >
              {post.title}
            </Typography>
          </Box>

          <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <IconEye size={18} />
              <Typography variant="body1">{post.views}</Typography>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <IconMessage2 size={18} />
              <Typography variant="body1">{comments.length}</Typography>
            </Stack>
            <Stack
              direction="row"
              spacing={1}
              sx={{ ml: "auto", alignItems: "center" }}
            >
              <IconPoint size={16} />
              <Typography component="small" variant="body2">
                {post.date}
              </Typography>
            </Stack>
          </Stack>
        </CardContent>

        <Divider />

        <CardContent sx={{ p: "30px !important" }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 600,
              fontSize: { xs: "1.5rem", md: "1.875rem" },
              lineHeight: { xs: "1.9rem", md: "2.25rem" },
              mb: 2,
            }}
          >
            Title of the paragraph
          </Typography>

          <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.7 }}>
            But you cannot figure out what it is or what it can do. MTA web
            directory is the simplest way in which one can bid on a link, or a
            few links if they wish to do so. The link directory on MTA displays
            all of the links it currently has, and does so in alphabetical order,
            which makes it much easier for someone to find what they are looking
            for if it is something specific and they do not want to go through all
            the other sites and links as well. It allows you to start your bid at
            the bottom and slowly work your way to the top of the list.
          </Typography>

          <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.7 }}>
            Gigure out what it is or what it can do. MTA web directory is the
            simplest way in which one can bid on a link, or a few links if they
            wish to do so. The link directory on MTA displays all of the links it
            currently has, and does so in alphabetical order, which makes it much
            easier for someone to find what they are looking for if it is
            something specific and they do not want to go through all the other
            sites and links as well. It allows you to start your bid at the bottom
            and slowly work your way to the top of the
          </Typography>

          <Typography variant="body1" fontWeight={600} sx={{ mb: 1 }}>
            This is strong text.
          </Typography>
          <Typography variant="body1" fontStyle="italic" sx={{ mb: 1 }}>
            This is italic text.
          </Typography>

          <Box sx={{ my: 4 }}>
            <Divider />
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 600,
              fontSize: "1.5rem",
              lineHeight: "1.75rem",
              mb: 1.5,
            }}
          >
            Unorder list.
          </Typography>
          <Box component="ul" sx={{ pl: 3, mb: 0, "& li": { mb: 0.5 } }}>
            <li>Gigure out what it is or</li>
            <li>The links it currently</li>
            <li>It allows you to start your bid</li>
            <li>Gigure out what it is or</li>
            <li>The links it currently</li>
            <li>It allows you to start your bid</li>
          </Box>

          <Box sx={{ my: 4 }}>
            <Divider />
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 600,
              fontSize: "1.5rem",
              lineHeight: "1.75rem",
              mb: 1.5,
            }}
          >
            Order list.
          </Typography>
          <Box component="ol" sx={{ pl: 3, mb: 0, "& li": { mb: 0.5 } }}>
            <li>Gigure out what it is or</li>
            <li>The links it currently</li>
            <li>It allows you to start your bid</li>
            <li>Gigure out what it is or</li>
            <li>The links it currently</li>
            <li>It allows you to start your bid</li>
          </Box>

          <Box sx={{ my: 4 }}>
            <Divider />
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 600,
              fontSize: "1.5rem",
              lineHeight: "1.75rem",
              mb: 1.5,
            }}
          >
            Quotes
          </Typography>
          <Box
            sx={{
              p: 2,
              mt: 2,
              bgcolor: (t) =>
                t.palette.mode === "dark" ? "grey.800" : "grey.100",
              borderRadius: "13px",
            }}
          >
            <Typography
              variant="h6"
              fontWeight={600}
              sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}
            >
              <IconQuote size={24} />
              Life is short, Smile while you still have teeth!
            </Typography>
          </Box>
        </CardContent>
      </BlankCard>

      <BlankCard sx={{ mt: 3 }}>
        <CardContent sx={{ p: "30px !important" }}>
          <Typography variant="h4" fontWeight={600}>
            Post Comments
          </Typography>
          <Box sx={{ height: 16 }} />
          <TextField
            fullWidth
            multiline
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
          />
          <Box sx={{ height: 24 }} />
          <Button variant="contained" color="primary" onClick={handlePostComment}>
            Post Comment
          </Button>

          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", mb: 3, mt: 5 }}
          >
            <Typography variant="h4" fontWeight={600}>
              Comments
            </Typography>
            <Box
              sx={{
                px: 1.5,
                py: 1,
                color: "primary.main",
                bgcolor: "primary.light",
                borderRadius: "13px",
              }}
            >
              <Typography variant="h6" fontWeight={600}>
                {comments.length}
              </Typography>
            </Box>
          </Stack>

          <Stack spacing={3}>
            {comments.map((item) => (
              <Stack key={item.id} direction="row" spacing={2}>
                <Avatar src={item.avatar} alt={item.name} />
                <Box sx={{ flex: 1 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center", mb: 0.5 }}
                  >
                    <Typography fontWeight={600}>{item.name}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {item.time}
                    </Typography>
                  </Stack>
                  <Typography variant="body1" color="textSecondary">
                    {item.text}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </BlankCard>
    </Box>
  );
}

export default function BlogPostsApp({ title = "Post" }: { title?: string }) {
  if (title.toLowerCase().includes("detail")) {
    return <BlogDetailView />;
  }

  const featured = POSTS.filter((p) => p.featured);
  const standard = POSTS.filter((p) => !p.featured);

  return (
    <Box>
      <Grid container spacing={3}>
        {featured.map((post) => (
          <Grid key={post.id} size={{ xs: 12, lg: 6 }}>
            <FeaturedCard post={post} />
          </Grid>
        ))}
        {standard.map((post) => (
          <Grid key={post.id} size={{ xs: 12, md: 6, lg: 4 }}>
            <StandardCard post={post} />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Pagination count={3} color="primary" shape="rounded" />
      </Box>
    </Box>
  );
}
