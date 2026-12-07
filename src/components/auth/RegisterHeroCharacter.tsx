"use client";

import { Box, keyframes } from "@mui/material";
import { useColorMode } from "@/app/context/ColorModeContext";

const pulseRing = keyframes`
  0% { opacity: 0.28; transform: translate(-50%, -50%) scale(0.96); }
  50% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
  100% { opacity: 0.28; transform: translate(-50%, -50%) scale(0.96); }
`;

const RING_SIZES = [34, 56, 80, 108, 140, 176, 216];

/** Animated concentric rings — anchored to the left (visible) half only */
export default function RegisterHeroCharacter() {
  const { accentMain } = useColorMode();

  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        bottom: 0,
        width: { xs: "100%", md: "50%" },
        pointerEvents: "none",
        zIndex: 3,
        overflow: "hidden",
        display: { xs: "none", md: "block" },
        "@media (prefers-reduced-motion: reduce)": {
          "& *": { animation: "none !important" },
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          left: "50%",
          top: "48%",
          width: "62%",
          maxWidth: 380,
          aspectRatio: "1",
          borderRadius: "50% !important",
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${accentMain}28 0%, transparent 72%)`,
        }}
      />

      {RING_SIZES.map((size, i) => (
        <Box
          key={size}
          sx={{
            position: "absolute",
            left: "50%",
            top: "48%",
            width: `${size}%`,
            maxWidth: 780,
            aspectRatio: "1",
            borderRadius: "50% !important",
            border: "1px solid",
            borderColor:
              i % 2 === 0 ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.16)",
            transform: "translate(-50%, -50%)",
            animation: `${pulseRing} ${5.5 + i * 0.65}s ease-in-out infinite`,
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </Box>
  );
}
