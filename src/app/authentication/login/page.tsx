"use client";

import Link from "next/link";
import { Box, Button, Typography, keyframes } from "@mui/material";
import { IconQuestionMark } from "@tabler/icons-react";
import PageContainer from "@/components/shared/PageContainer";
import AuthLogin from "@/components/auth/AuthLogin";
import AppLogo from "@/components/shared/AppLogo";
import { useLocale } from "@/app/context/LocaleContext";
import { useColorMode } from "@/app/context/ColorModeContext";
import { mixHex } from "@/utils/theme/accents";
import { ROUTES } from "@/modules";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

/** Seamless right → left scroll (tile is 50% of track width) */
const waveScroll = keyframes`
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
`;

/** One scroll-tile width (continuous path — no mid-join seam) */
const WAVE_TILE = 2880;
const WAVE_BOTTOM = 520;
const WAVE_SAMPLES = 160;

/** Smooth sinusoidal fill — integer periods so start/end Y match for looping */
function buildSineWave(
  phase: number,
  baseline: number,
  amplitude: number,
  periods: number,
  width = WAVE_TILE,
  samples = WAVE_SAMPLES
) {
  const parts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = +(t * width).toFixed(3);
    const y = +(
      baseline +
      Math.sin(t * periods * Math.PI * 2 + phase) * amplitude
    ).toFixed(3);
    parts.push(i === 0 ? `M${x} ${y}` : `L${x} ${y}`);
  }
  // Close below — no vertical seam inside the ribbon
  parts.push(`L${width} ${WAVE_BOTTOM} L0 ${WAVE_BOTTOM} Z`);
  return parts.join(" ");
}

// 4 periods across one tile; morph phases = traveling undulation
const WAVE_PHASES = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2, Math.PI * 2].map(
  (phase) => buildSineWave(phase, 118, 58, 4)
);
const WAVE_PHASES_SOFT = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2, Math.PI * 2].map(
  (phase) => buildSineWave(phase + 0.6, 132, 48, 4)
);
const WAVE_D_ANIM = WAVE_PHASES.join(";");
const WAVE_D_ANIM_SOFT = WAVE_PHASES_SOFT.join(";");

export default function LoginPage() {
  const { t } = useLocale();
  const { accentMain } = useColorMode();
  const waveEnd = mixHex(accentMain, "#ff4ecd", 0.72);
  const waveMid = mixHex(accentMain, "#c44bff", 0.45);
  const waveSoft = mixHex(accentMain, "#ffffff", 0.22);

  return (
    <PageContainer title="Login" description="KCSI Template login">
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100dvh",
          maxWidth: "100vw",
          bgcolor: "#FFFFFF",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          // Override global `.MuiBox-root { borderRadius: 18px }`
          borderRadius: "0 !important",
          m: "0 !important",
          p: 0,
        }}
      >
        {/*
          Wave background:
          - mobile: diagonal band (top-left → bottom-right)
          - md+: horizontal strip at the bottom
        */}
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            zIndex: 0,
            pointerEvents: "none",
            overflow: "hidden",
            borderRadius: "0 !important",
            // Full viewport on mobile so diagonal can span the device
            inset: { xs: 0, md: "auto 0 0 0" },
            width: "100%",
            height: { xs: "100%", md: "56%" },
            "@media (prefers-reduced-motion: reduce)": {
              "& .kcsi-wave-track": { animation: "none !important" },
              "& .kcsi-wave-undulate animate": { display: "none" },
            },
          }}
        >
          <Box
            sx={{
              position: "absolute",
              borderRadius: "0 !important",
              // Mobile: oversized + rotated so the wavy edge runs TL → BR
              width: { xs: "190vmax", md: "100%" },
              height: { xs: "95vmax", md: "100%" },
              left: { xs: "50%", md: 0 },
              top: { xs: "50%", md: "auto" },
              bottom: { xs: "auto", md: 0 },
              transform: {
                xs: "translate(-62%, -18%) rotate(-38deg)",
                md: "none",
              },
              transformOrigin: { xs: "center center", md: "bottom left" },
            }}
          >
            <Box
              component="svg"
              className="kcsi-wave-track"
              viewBox={`0 0 ${WAVE_TILE * 2} ${WAVE_BOTTOM}`}
              preserveAspectRatio="none"
              shapeRendering="geometricPrecision"
              sx={{
                position: "absolute",
                left: 0,
                bottom: 0,
                width: "200%",
                height: "100%",
                display: "block",
                animation: `${waveScroll} 22s linear infinite`,
                willChange: "transform",
              }}
            >
              <defs>
                {/* gradient repeats each tile so the loop join stays color-matched */}
                <linearGradient
                  id="kcsiLoginWave"
                  gradientUnits="userSpaceOnUse"
                  x1={0}
                  y1={0}
                  x2={WAVE_TILE}
                  y2={0}
                >
                  {/* Start == end color so the scroll loop has no color seam */}
                  <stop offset="0%" stopColor={accentMain} />
                  <stop offset="35%" stopColor={waveMid} />
                  <stop offset="70%" stopColor={waveEnd} />
                  <stop offset="100%" stopColor={accentMain} />
                </linearGradient>
              </defs>
              {/* One continuous ribbon per tile — no mid-path join line */}
              <path className="kcsi-wave-undulate" d={WAVE_PHASES[0]} fill="url(#kcsiLoginWave)">
                <animate
                  attributeName="d"
                  values={WAVE_D_ANIM}
                  dur="7s"
                  repeatCount="indefinite"
                  calcMode="spline"
                  keyTimes="0;0.25;0.5;0.75;1"
                  keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
                />
              </path>
              {/* Slight overlap kills sub-pixel hairline at the loop join */}
              <path
                className="kcsi-wave-undulate"
                d={WAVE_PHASES[0]}
                fill="url(#kcsiLoginWave)"
                transform={`translate(${WAVE_TILE - 2} 0)`}
              >
                <animate
                  attributeName="d"
                  values={WAVE_D_ANIM}
                  dur="7s"
                  repeatCount="indefinite"
                  calcMode="spline"
                  keyTimes="0;0.25;0.5;0.75;1"
                  keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
                />
              </path>
            </Box>

            <Box
              component="svg"
              className="kcsi-wave-track"
              viewBox={`0 0 ${WAVE_TILE * 2} ${WAVE_BOTTOM}`}
              preserveAspectRatio="none"
              shapeRendering="geometricPrecision"
              sx={{
                position: "absolute",
                left: 0,
                bottom: 0,
                width: "200%",
                height: "100%",
                display: "block",
                opacity: 0.28,
                mixBlendMode: "soft-light",
                animation: `${waveScroll} 34s linear infinite`,
                willChange: "transform",
              }}
            >
              <path className="kcsi-wave-undulate" d={WAVE_PHASES_SOFT[0]} fill={waveSoft}>
                <animate
                  attributeName="d"
                  values={WAVE_D_ANIM_SOFT}
                  dur="9s"
                  repeatCount="indefinite"
                  calcMode="spline"
                  keyTimes="0;0.25;0.5;0.75;1"
                  keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
                />
              </path>
              <path
                className="kcsi-wave-undulate"
                d={WAVE_PHASES_SOFT[0]}
                fill={waveSoft}
                transform={`translate(${WAVE_TILE - 2} 0)`}
              >
                <animate
                  attributeName="d"
                  values={WAVE_D_ANIM_SOFT}
                  dur="9s"
                  repeatCount="indefinite"
                  calcMode="spline"
                  keyTimes="0;0.25;0.5;0.75;1"
                  keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1"
                />
              </path>
            </Box>
          </Box>
        </Box>

        {/* Top bar */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            px: { xs: 2, sm: 3, md: 4 },
            pt: { xs: 2, sm: 2.5 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, minWidth: 0 }}>
            <AppLogo variant="icon" height={48} />
            <Typography
              sx={{
                display: { xs: "none", sm: "block" },
                color: "#7A8494",
                fontSize: "0.88rem",
                fontWeight: 500,
                whiteSpace: "nowrap",
              }}
            >
              {t("auth.tagline")}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, flexShrink: 0 }}>
            <Typography
              sx={{
                display: { xs: "none", md: "block" },
                color: "#5A6575",
                fontSize: "0.9rem",
                fontWeight: 500,
              }}
            >
              {t("auth.noAccount")}
            </Typography>
            <Button
              component={Link}
              href={ROUTES.auth.register}
              variant="contained"
              color="primary"
              sx={{
                textTransform: "none",
                fontWeight: 700,
                borderRadius: "10px",
                px: 2,
                py: 0.85,
                boxShadow: "none",
                minWidth: 0,
                "&:hover": { boxShadow: "none", filter: "brightness(0.95)" },
              }}
            >
              {t("auth.signUp")}
            </Button>
          </Box>
        </Box>

        {/* Center card */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: { xs: 2, sm: 3 },
            py: { xs: 3, sm: 4 },
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 440,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              animation: `${fadeUp} 0.55s ease both`,
            }}
          >
            <Box
              sx={{
                width: "100%",
                bgcolor: "#fff",
                borderRadius: "16px !important",
                boxShadow: "0 18px 50px rgba(28, 36, 52, 0.14)",
                px: { xs: 2.5, sm: 3.5 },
                py: { xs: 3, sm: 3.5 },
              }}
            >
              <AuthLogin />
            </Box>

            <Box
              component="button"
              type="button"
              aria-label={t("auth.help")}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                mt: 2,
                border: "1px solid rgba(255,255,255,0.28)",
                cursor: "pointer",
                bgcolor: "rgba(255,255,255,0.18)",
                color: "#fff",
                WebkitBackdropFilter: "blur(10px)",
                backdropFilter: "blur(10px)",
                borderRadius: "12px !important",
                px: "10px",
                py: "8px",
                boxShadow: "0 8px 20px rgba(20, 16, 40, 0.18)",
                transition: "background-color .15s ease, transform .15s ease",
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.28)",
                  transform: "translateY(-1px)",
                },
              }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: "8px !important",
                  bgcolor: "rgba(255,255,255,0.22)",
                  border: "1px solid rgba(255,255,255,0.35)",
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                  color: "#fff",
                }}
              >
                <IconQuestionMark size={15} stroke={2.6} />
              </Box>
              <Typography
                component="span"
                sx={{
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "0.01em",
                  lineHeight: 1,
                  pr: 0.25,
                }}
              >
                {t("auth.help")}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Bottom links */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            pb: { xs: 2.5, sm: 3 },
            pt: { xs: 1.5, sm: 1.5 },
            px: 2,
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              color: "rgba(255,255,255,0.95)",
              fontSize: "0.9rem",
              fontWeight: 500,
              mb: 1,
            }}
          >
            {t("auth.noAccount")}{" "}
            <Box
              component={Link}
              href={ROUTES.auth.register}
              sx={{
                display: "inline",
                color: "#fff",
                fontWeight: 800,
                textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              {t("auth.signUp")}
            </Box>
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.72)",
              fontSize: "0.68rem",
              maxWidth: 440,
              mx: "auto",
              lineHeight: 1.45,
            }}
          >
            {t("auth.legal")}
          </Typography>
        </Box>
      </Box>
    </PageContainer>
  );
}
