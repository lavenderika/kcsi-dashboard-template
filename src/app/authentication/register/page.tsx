"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Box, Button, Typography, keyframes } from "@mui/material";
import { IconUserPlus } from "@tabler/icons-react";
import PageContainer from "@/components/shared/PageContainer";
import AuthRegister from "@/components/auth/AuthRegister";
import RegisterHeroCharacter from "@/components/auth/RegisterHeroCharacter";
import AppLogo from "@/components/shared/AppLogo";
import { useLocale } from "@/app/context/LocaleContext";
import { BRAND_NAME, useBranding } from "@/app/context/BrandingContext";
import { ROUTES } from "@/modules";

const fadeSlide = keyframes`
  from { opacity: 0; transform: scale(1.04); }
  to { opacity: 1; transform: scale(1); }
`;

/** Carousel / image layer: transparent → visible only */
const heroFadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

/** Form panel: short grow on left, then continuous slide (no mid-hold) */
const panelEnter = keyframes`
  0% {
    opacity: 0;
    transform: translate3d(-100%, 0, 0) scale(0.52);
  }
  28% {
    opacity: 1;
    transform: translate3d(-100%, 0, 0) scale(1);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
`;

/**
 * Motion echo: same continuous path as panel, fade near the end.
 * Staggered delays make echoes follow one-by-one (close behind).
 */
const panelEcho = keyframes`
  0% {
    opacity: 0;
    transform: translate3d(-100%, 0, 0) scale(0.52);
  }
  28% {
    opacity: 1;
    transform: translate3d(-100%, 0, 0) scale(1);
  }
  92% {
    opacity: 0.45;
    transform: translate3d(-3%, 0, 0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate3d(0, 0, 0) scale(1);
  }
`;

const copyFade = keyframes`
  from { opacity: 0; transform: translate3d(0, 12px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
`;

const SLIDE_MS = 5500;
const INTRO_MS = 4500;

export default function RegisterPage() {
  const { t } = useLocale();
  const { registerHeroImages } = useBranding();
  const [active, setActive] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [panelSettled, setPanelSettled] = useState(false);

  useEffect(() => {
    setActive(0);
  }, [registerHeroImages]);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setIntroDone(true);
      setPanelSettled(true);
      return;
    }
    const id = window.setTimeout(() => setIntroDone(true), INTRO_MS);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!introDone || registerHeroImages.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % registerHeroImages.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [introDone, registerHeroImages]);

  return (
    <PageContainer title={t("auth.registerTitle")} description="KCSI Template register">
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100dvh",
          overflow: "hidden",
          borderRadius: "0 !important",
          m: "0 !important",
          p: 0,
          bgcolor: "#12100f",
        }}
      >
        {/* Full-bleed carousel — grows small → large on enter */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            animation: `${heroFadeIn} 1.85s ease both`,
            willChange: "opacity",
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
            },
          }}
        >
          {registerHeroImages.map((src, index) => {
            const isActive = index === active;
            return (
              <Box
                key={`${src.slice(0, 48)}-${index}`}
                sx={{
                  position: "absolute",
                  inset: 0,
                  opacity: isActive ? 1 : 0,
                  transition: "opacity 1.1s ease",
                  zIndex: isActive ? 1 : 0,
                  pointerEvents: "none",
                  animation:
                    introDone && isActive ? `${fadeSlide} 1.2s ease` : "none",
                  "@media (prefers-reduced-motion: reduce)": {
                    animation: "none",
                    transition: "opacity 0.4s ease",
                  },
                }}
              >
                <Box
                  component="img"
                  src={src}
                  alt=""
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                  }}
                />
              </Box>
            );
          })}

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 2,
              background: {
                xs: "linear-gradient(180deg, rgba(18,14,13,0.35) 0%, rgba(18,14,13,0.55) 100%)",
                md: "linear-gradient(90deg, rgba(18,14,13,0.72) 0%, rgba(18,14,13,0.42) 42%, rgba(18,14,13,0.18) 68%, rgba(18,14,13,0.08) 100%)",
              },
              borderRadius: "0 !important",
            }}
          />

          <RegisterHeroCharacter />

          {/* Left copy over the photo */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              position: "absolute",
              inset: 0,
              zIndex: 4,
              flexDirection: "column",
              justifyContent: "space-between",
              width: { md: "50%" },
              px: { md: 4, lg: 5.5 },
              py: { md: 4, lg: 5 },
              color: "#fff",
              pointerEvents: "none",
              animation: `${copyFade} 1.1s ease 1.15s both`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          >
            <Typography
              sx={{
                maxWidth: 360,
                fontSize: "0.95rem",
                fontWeight: 500,
                color: "rgba(255,255,255,0.78)",
                lineHeight: 1.5,
              }}
            >
              {t("auth.registerTagline")}
            </Typography>

            <Box sx={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: { md: "2.4rem", lg: "2.85rem" },
                  letterSpacing: "-0.035em",
                  lineHeight: 1.1,
                  mb: 1,
                  maxWidth: 380,
                  textShadow: "0 8px 28px rgba(0,0,0,0.35)",
                }}
              >
                {t("auth.registerHeadline")}
              </Typography>
            </Box>

            <Typography sx={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.5)" }}>
              © 2027 {BRAND_NAME}
            </Typography>
          </Box>

          {/* Carousel dots */}
          {registerHeroImages.length > 1 ? (
            <StackDots
              count={registerHeroImages.length}
              active={active}
              onSelect={setActive}
            />
          ) : null}
        </Box>

        {/* White motion echoes — follow the panel one-by-one (lag behind to the left) */}
        {[0.7, 0.5, 0.34, 0.2].map((opacity, i) => (
          <Box
            key={opacity}
            aria-hidden
            sx={{
              display: { xs: "none", md: "block" },
              position: "absolute",
              zIndex: 4,
              top: 0,
              right: 0,
              bottom: 0,
              width: "50%",
              borderRadius: "28px !important",
              bgcolor: `rgba(255,255,255,${opacity})`,
              pointerEvents: "none",
              transformOrigin: "center center",
              backfaceVisibility: "hidden",
              // Small lag so echoes stay close behind the panel
              animation: `${panelEcho} 2.6s cubic-bezier(0.33, 0.1, 0.2, 1) ${1.2 + (i + 1) * 0.035}s both`,
              willChange: "transform, opacity",
              "@media (prefers-reduced-motion: reduce)": {
                display: "none",
              },
            }}
          />
        ))}

        {/* Form shell */}
        <Box
          onAnimationEnd={(e) => {
            if (e.currentTarget !== e.target) return;
            setPanelSettled(true);
          }}
          sx={{
            position: "absolute",
            zIndex: 5,
            top: 0,
            right: 0,
            bottom: 0,
            width: { xs: "100%", md: "50%" },
            transformOrigin: "center center",
            backfaceVisibility: "hidden",
            animation: `${panelEnter} 2.6s cubic-bezier(0.33, 0.1, 0.2, 1) 1.2s both`,
            willChange: "transform, opacity",
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
            },
          }}
        >
          <Box
            sx={{
              height: "100%",
              bgcolor: "#FFFFFF",
              borderRadius: {
                xs: "0 !important",
                md: panelSettled ? "28px 0 0 28px !important" : "28px !important",
              },
              transition: {
                xs: "none",
                md: "border-radius 0.45s ease",
              },
              boxShadow: {
                xs: "none",
                md: "-18px 0 48px rgba(0,0,0,0.18), -40px 0 80px rgba(0,0,0,0.1)",
              },
              display: "flex",
              flexDirection: "column",
              minHeight: 0,
              overflow: "auto",
              px: { xs: 2.5, sm: 4, md: 5, lg: 7 },
              py: { xs: 3, md: 4 },
            }}
          >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              mb: { xs: 4, md: 5 },
              flexShrink: 0,
            }}
          >
            <AppLogo variant="icon" height={48} />
            <Button
              component={Link}
              href={ROUTES.auth.login}
              startIcon={<IconUserPlus size={18} />}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                color: "#1B1F2A",
                borderRadius: "10px !important",
                px: 1.5,
                "&:hover": { bgcolor: "rgba(0,0,0,0.04)" },
              }}
            >
              {t("auth.login")}
            </Button>
          </Box>

          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              maxWidth: 440,
              width: "100%",
              mx: "auto",
              py: 2,
            }}
          >
            <Box sx={{ display: { xs: "block", md: "none" }, mb: 2 }}>
              <Typography sx={{ fontWeight: 800, fontSize: "1.35rem", mb: 0.5, color: "#1B1F2A" }}>
                {t("auth.registerHeadline")}
              </Typography>
              <Typography sx={{ color: "#7A8494", fontSize: "0.9rem", mb: 2 }}>
                {t("auth.registerTagline")}
              </Typography>
            </Box>

            <AuthRegister />

            <Typography
              sx={{
                mt: 3,
                textAlign: "center",
                color: "#7A8494",
                fontSize: "0.92rem",
                fontWeight: 500,
              }}
            >
              {t("auth.haveAccount")}{" "}
              <Box
                component={Link}
                href={ROUTES.auth.login}
                sx={{
                  display: "inline",
                  color: "primary.main",
                  fontWeight: 700,
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                {t("auth.login")}
              </Box>
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              flexWrap: "wrap",
              pt: 2,
              flexShrink: 0,
            }}
          >
            <Typography sx={{ fontSize: "0.78rem", color: "#9AA5B5" }}>
              © 2027 {BRAND_NAME}
            </Typography>
            <Typography
              component={Link}
              href="/"
              sx={{
                fontSize: "0.78rem",
                color: "#5A6575",
                fontWeight: 600,
                textDecoration: "none",
                "&:hover": { color: "primary.main" },
              }}
            >
              {t("auth.contactUs")}
            </Typography>
          </Box>
          </Box>
        </Box>
      </Box>
    </PageContainer>
  );
}

function StackDots({
  count,
  active,
  onSelect,
}: {
  count: number;
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <Box
      sx={{
        display: { xs: "none", md: "flex" },
        position: "absolute",
        left: { md: 32, lg: 44 },
        bottom: { md: 88, lg: 96 },
        zIndex: 4,
        gap: 0.85,
        alignItems: "center",
      }}
    >
      {Array.from({ length: count }).map((_, index) => {
        const isActive = index === active;
        return (
          <Box
            key={index}
            component="button"
            type="button"
            aria-label={`Slide ${index + 1}`}
            onClick={() => onSelect(index)}
            sx={{
              width: isActive ? 22 : 8,
              height: 8,
              borderRadius: "999px !important",
              border: 0,
              p: 0,
              cursor: "pointer",
              bgcolor: isActive ? "#fff" : "rgba(255,255,255,0.4)",
              transition: "width 0.25s ease, background-color 0.25s ease",
            }}
          />
        );
      })}
    </Box>
  );
}
