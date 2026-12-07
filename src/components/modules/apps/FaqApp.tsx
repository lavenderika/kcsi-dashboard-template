"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Avatar,
  AvatarGroup,
  Box,
  Breadcrumbs,
  Button,
  Divider,
  Grid,
  Typography,
} from "@mui/material";
import { IconChevronDown, IconCircle } from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

const FAQ_ITEMS = [
  {
    question: "What is an Admin Dashboard?",
    answer:
      "Admin Dashboard is the backend interface of a website or an application that helps to manage the website's overall content and settings. It is widely used by the site owners to keep track of their website, make changes to their content, and more.",
  },
  {
    question: "What should an admin dashboard template include?",
    answer:
      "Admin dashboard template should include user & SEO friendly design with a variety of components and application designs to help create your own web application with ease. This could include customization options, technical support and about 6 months of future updates.",
  },
  {
    question: "Why use the KCSI Template?",
    answer:
      "KCSI Template is a modular Next.js admin starter built for internal products. It ships with feature switchboard modules, branding controls, and ready UI patterns so teams can enable only what they need.",
  },
  {
    question: "How do I enable or disable modules?",
    answer:
      "Use the module registry and enabled flags to turn features on or off without rewriting routes. Disabled modules stay out of the sidebar and page shell so the dashboard stays focused on active workflows.",
  },
];

const SUPPORT_AVATARS = [
  "/images/profile/user-1.jpg",
  "/images/profile/user-2.png",
  "/images/profile/user-3.png",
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
        FAQ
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
        <Typography color="textPrimary">FAQ</Typography>
      </Breadcrumbs>
    </Box>
  );
}

export default function FaqApp() {
  return (
    <Box>
      <PageHeader />

      <Grid container spacing={3} sx={{ justifyContent: "center" }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Typography
            variant="h3"
            sx={{ fontWeight: 600, textAlign: "center", mb: 1 }}
          >
            Frequently asked questions
          </Typography>
          <Typography
            variant="h6"
            color="textPrimary"
            sx={{ fontWeight: 400, textAlign: "center", mb: 4 }}
          >
            Get to know more about the KCSI admin dashboard template
          </Typography>

          {FAQ_ITEMS.map((item, index) => {
            const panelId = `faq-panel-${index}`;
            return (
              <Accordion
                key={panelId}
                elevation={0}
                sx={{
                  bgcolor: "background.paper",
                  "&:before": {
                    backgroundColor: "grey.100",
                  },
                  "&.Mui-expanded": {
                    margin: "16px 0",
                  },
                  "&:first-of-type": {
                    borderTopLeftRadius: "18px",
                    borderTopRightRadius: "18px",
                  },
                  "&:last-of-type": {
                    borderBottomLeftRadius: "18px",
                    borderBottomRightRadius: "18px",
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<IconChevronDown size={20} />}
                  aria-controls={`${panelId}-content`}
                  id={`${panelId}-header`}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600, px: 2, py: 1 }}>
                    {item.question}
                  </Typography>
                </AccordionSummary>
                <Divider />
                <AccordionDetails sx={{ px: 2, pb: 2, pt: 1 }}>
                  <Typography
                    variant="subtitle1"
                    color="textPrimary"
                    sx={{ pt: 1, px: 2 }}
                  >
                    {item.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Grid>

        <Grid size={{ xs: 12, lg: 10 }}>
          <BlankCard
            sx={{
              bgcolor: "primary.light",
              p: 5,
              mt: 7,
              boxShadow: "none",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <AvatarGroup
                max={3}
                sx={{
                  flexDirection: "row",
                  justifyContent: "center",
                  "& .MuiAvatar-root": {
                    border: "2px solid",
                    borderColor: "background.default",
                    boxSizing: "content-box",
                    width: 40,
                    height: 40,
                  },
                }}
              >
                {SUPPORT_AVATARS.map((src) => (
                  <Avatar key={src} alt="support" src={src} />
                ))}
              </AvatarGroup>

              <Typography
                variant="h3"
                sx={{ fontWeight: 600, textAlign: "center", mt: 3, mb: 1 }}
              >
                Still have questions
              </Typography>
              <Typography
                variant="h6"
                color="textPrimary"
                sx={{
                  fontWeight: 400,
                  textAlign: "center",
                  lineHeight: "23px",
                }}
              >
                Can&apos;t find the answer your&apos;re looking for ? Please chat
                to our friendly team.
              </Typography>

              <Box sx={{ textAlign: "center", mt: 3 }}>
                <Button variant="contained" color="primary">
                  Chat with us
                </Button>
              </Box>
            </Box>
          </BlankCard>
        </Grid>
      </Grid>
    </Box>
  );
}
