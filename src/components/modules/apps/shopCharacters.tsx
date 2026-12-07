"use client";

import { Box } from "@mui/material";

function Frame({
  id,
  from,
  to,
  children,
}: {
  id: string;
  from: string;
  to: string;
  children: React.ReactNode;
}) {
  return (
    <svg viewBox="0 0 320 320" width="100%" height="100%" role="img">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="320" height="320" fill={`url(#${id})`} />
      {children}
    </svg>
  );
}

function Face({
  cx,
  cy,
  scale = 1,
}: {
  cx: number;
  cy: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <ellipse cx="-16" cy="-2" rx="4.2" ry="5" fill="#2b2118" />
      <ellipse cx="16" cy="-2" rx="4.2" ry="5" fill="#2b2118" />
      <circle cx="-14.6" cy="-3.4" r="1.3" fill="#fff" />
      <circle cx="17.4" cy="-3.4" r="1.3" fill="#fff" />
      <path d="M-8 12 Q0 20 8 12" fill="none" stroke="#2b2118" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="-28" cy="8" rx="7" ry="4" fill="#ffb4c2" opacity="0.85" />
      <ellipse cx="28" cy="8" rx="7" ry="4" fill="#ffb4c2" opacity="0.85" />
    </g>
  );
}

export function ShopCharacter({ kind }: { kind: string }) {
  let art: React.ReactNode = null;

  if (kind === "teddy") {
    art = (
      <Frame id="teddy" from="#f6efe6" to="#e7d3c0">
        <ellipse cx="160" cy="286" rx="90" ry="14" fill="#000" opacity="0.08" />
        <circle cx="92" cy="118" r="28" fill="#e7c39a" />
        <circle cx="228" cy="118" r="28" fill="#e7c39a" />
        <circle cx="92" cy="118" r="14" fill="#f3d7b5" />
        <circle cx="228" cy="118" r="14" fill="#f3d7b5" />
        <circle cx="160" cy="156" r="62" fill="#efd0aa" />
        <ellipse cx="160" cy="168" rx="28" ry="22" fill="#f7e2c8" />
        <ellipse cx="160" cy="174" rx="10" ry="7" fill="#d9a87a" />
        <Face cx={160} cy={150} />
        <ellipse cx="118" cy="230" rx="28" ry="22" fill="#e7c39a" />
        <ellipse cx="202" cy="230" rx="28" ry="22" fill="#e7c39a" />
        <rect x="186" y="196" width="62" height="52" rx="8" fill="#2c2c2c" />
        <path d="M186 222 H248" stroke="#f4a7c5" strokeWidth="8" />
        <path d="M217 196 V248" stroke="#f4a7c5" strokeWidth="8" />
        <circle cx="217" cy="222" r="8" fill="#f4a7c5" />
      </Frame>
    );
  } else if (kind === "laptop") {
    art = (
      <Frame id="laptop" from="#f3efe8" to="#e4ddd2">
        <rect x="70" y="210" width="190" height="16" rx="4" fill="#c5ccd3" />
        <rect x="92" y="78" width="150" height="132" rx="10" fill="#dfe6ee" />
        <rect x="102" y="88" width="130" height="100" rx="6" fill="#f7fbff" />
        <Face cx={167} cy={138} scale={0.85} />
        <rect x="150" y="188" width="34" height="6" rx="2" fill="#b7c2ce" />
        <ellipse cx="86" cy="232" rx="22" ry="10" fill="#c47a55" />
        <rect x="74" y="206" width="24" height="26" rx="4" fill="#d9926a" />
      </Frame>
    );
  } else if (kind === "console") {
    art = (
      <Frame id="console" from="#f4f6f8" to="#dfe6ee">
        <ellipse cx="160" cy="250" rx="100" ry="16" fill="#000" opacity="0.06" />
        <path d="M78 150 Q78 96 140 96 H180 Q242 96 242 150 V176 Q242 214 190 214 H130 Q78 214 78 176 Z" fill="#e8edf2" />
        <path d="M78 150 Q78 108 132 108 H188 Q242 108 242 150 V168 H78 Z" fill="#f7f9fb" />
        <circle cx="118" cy="156" r="16" fill="#d5dde6" />
        <path d="M118 146 V166 M108 156 H128" stroke="#8ea0b5" strokeWidth="3" strokeLinecap="round" />
        <circle cx="196" cy="146" r="7" fill="#ff5a7a" />
        <circle cx="214" cy="162" r="7" fill="#3ecf8e" />
        <circle cx="178" cy="162" r="7" fill="#5aa6ff" />
        <circle cx="196" cy="178" r="7" fill="#ffd15c" />
        <Face cx={160} cy={132} scale={0.55} />
      </Frame>
    );
  } else if (kind === "headphones") {
    art = (
      <Frame id="headphones" from="#f7f4ef" to="#e7e1d8">
        <rect x="54" y="70" width="212" height="180" rx="28" fill="#2a2e33" />
        <rect x="70" y="86" width="180" height="148" rx="18" fill="#3a4048" />
        <path d="M104 150 Q160 78 216 150" fill="none" stroke="#f4f6f8" strokeWidth="14" strokeLinecap="round" />
        <rect x="86" y="140" width="48" height="64" rx="18" fill="#f7f8fa" />
        <rect x="186" y="140" width="48" height="64" rx="18" fill="#f7f8fa" />
        <Face cx={110} cy={172} scale={0.42} />
        <Face cx={210} cy={172} scale={0.42} />
      </Frame>
    );
  } else if (kind === "dino") {
    art = (
      <Frame id="dino" from="#fbf6ee" to="#f0e2cf">
        <ellipse cx="160" cy="250" rx="110" ry="16" fill="#000" opacity="0.06" />
        <path d="M70 210 L86 120 L110 210 Z" fill="#7dcea0" />
        <circle cx="88" cy="128" r="8" fill="#7dcea0" />
        <Face cx={92} cy={150} scale={0.35} />
        <ellipse cx="168" cy="196" rx="22" ry="36" fill="#f0c36a" />
        <circle cx="168" cy="150" r="16" fill="#f0c36a" />
        <Face cx={168} cy={150} scale={0.38} />
        <ellipse cx="230" cy="206" rx="34" ry="16" fill="#6fbf8a" />
        <circle cx="252" cy="190" r="14" fill="#6fbf8a" />
        <Face cx={252} cy={188} scale={0.32} />
        <path d="M214 214 Q230 196 250 210" fill="none" stroke="#6fbf8a" strokeWidth="8" strokeLinecap="round" />
      </Frame>
    );
  } else if (kind === "dress") {
    art = (
      <Frame id="dress" from="#f8f1ee" to="#eadfd8">
        <ellipse cx="160" cy="268" rx="70" ry="12" fill="#000" opacity="0.06" />
        <circle cx="160" cy="78" r="28" fill="#f3c7a8" />
        <path d="M132 78 Q160 108 188 78 Q176 96 160 96 Q144 96 132 78" fill="#3a2a24" />
        <Face cx={160} cy={82} scale={0.7} />
        <path d="M118 118 Q160 108 202 118 L214 168 L196 168 L188 210 Q160 228 132 210 L124 168 L106 168 Z" fill="#e23b4a" />
        <path d="M132 168 H188 L176 206 Q160 216 144 206 Z" fill="#c42536" />
        <circle cx="160" cy="146" r="5" fill="#f7d7de" />
      </Frame>
    );
  } else if (kind === "shoes") {
    art = (
      <Frame id="shoes" from="#f6f3f4" to="#e7e0e4">
        <path d="M62 196 Q110 150 176 176 L210 196 Q168 214 96 214 Q62 214 62 196 Z" fill="#e23b4a" />
        <path d="M168 168 L210 150 L228 176 L196 190 Z" fill="#c42536" />
        <circle cx="148" cy="186" r="4" fill="#f8d0d6" />
        <Face cx={120} cy={184} scale={0.4} />
        <path d="M108 230 Q156 188 230 214 L248 236 Q190 258 132 250 Q100 246 108 230 Z" fill="#ff4d62" />
        <path d="M214 206 L248 196 L258 220 L230 230 Z" fill="#d92640" />
        <Face cx={176} cy={228} scale={0.38} />
      </Frame>
    );
  } else if (kind === "purse") {
    art = (
      <Frame id="purse" from="#f7f2ea" to="#efe4d4">
        <rect x="58" y="108" width="92" height="78" rx="16" fill="#c9845a" />
        <path d="M78 108 Q104 78 130 108" fill="none" stroke="#a86a44" strokeWidth="6" />
        <Face cx={104} cy={146} scale={0.55} />
        <rect x="168" y="126" width="92" height="78" rx="16" fill="#ef6d62" />
        <path d="M188 126 Q214 98 240 126" fill="none" stroke="#d4534a" strokeWidth="6" />
        <Face cx={214} cy={164} scale={0.55} />
      </Frame>
    );
  } else if (kind === "psych") {
    art = (
      <Frame id="psych" from="#f4f1ea" to="#e6e0d4">
        <rect x="96" y="64" width="140" height="190" rx="8" fill="#1e2a44" />
        <rect x="108" y="78" width="116" height="162" rx="4" fill="#243456" />
        <rect x="122" y="98" width="88" height="8" rx="3" fill="#f2d48a" />
        <rect x="122" y="116" width="70" height="6" rx="3" fill="#8ea0c0" />
        <Face cx={166} cy={176} scale={0.7} />
        <circle cx="166" cy="168" r="16" fill="none" stroke="#f2d48a" strokeWidth="3" />
      </Frame>
    );
  } else if (kind === "innovation") {
    art = (
      <Frame id="innovation" from="#f6f3ee" to="#e8e2d8">
        <rect x="78" y="120" width="46" height="120" rx="4" fill="#f4f1ea" />
        <rect x="112" y="108" width="50" height="132" rx="4" fill="#2f3d34" />
        <rect x="150" y="124" width="42" height="116" rx="4" fill="#d7c4a3" />
        <path d="M210 210 C210 160 250 150 250 118 C250 96 230 86 214 100 C206 78 176 92 184 124 C168 136 168 168 186 184 C196 196 210 196 210 210 Z" fill="#7dcea0" />
        <Face cx={214} cy={132} scale={0.4} />
        <ellipse cx="160" cy="250" rx="90" ry="12" fill="#000" opacity="0.06" />
      </Frame>
    );
  } else if (kind === "angel") {
    art = (
      <Frame id="angel" from="#f8f4ef" to="#efe6da">
        <ellipse cx="108" cy="168" rx="36" ry="18" fill="#f7f7f7" transform="rotate(-18 108 168)" />
        <ellipse cx="214" cy="168" rx="36" ry="18" fill="#f7f7f7" transform="rotate(18 214 168)" />
        <circle cx="160" cy="112" r="30" fill="#f6d2b8" />
        <ellipse cx="160" cy="92" rx="18" ry="8" fill="#f2e4a8" />
        <Face cx={160} cy={114} scale={0.65} />
        <path d="M124 150 Q160 138 196 150 L188 214 Q160 232 132 214 Z" fill="#fff" />
        <path d="M148 150 H172 L166 214 H154 Z" fill="#f3e6ea" />
        <circle cx="160" cy="78" r="10" fill="none" stroke="#f2d48a" strokeWidth="3" />
      </Frame>
    );
  } else {
    art = (
      <Frame id="psalms" from="#f7f3ec" to="#ebe3d4">
        <rect x="92" y="70" width="136" height="176" rx="8" fill="#f4efe4" />
        <rect x="104" y="84" width="112" height="148" rx="4" fill="#fffaf2" />
        <rect x="120" y="104" width="80" height="8" rx="3" fill="#d7b56a" />
        <rect x="120" y="122" width="64" height="6" rx="3" fill="#e4d3b0" />
        <circle cx="196" cy="196" r="28" fill="#f7d7e2" />
        <circle cx="196" cy="184" r="10" fill="#f2e07a" />
        <Face cx={196} cy={202} scale={0.4} />
        <path d="M176 214 Q196 226 216 214" fill="none" stroke="#7dcea0" strokeWidth="3" />
      </Frame>
    );
  }

  return (
    <Box sx={{ width: "100%", height: "100%", lineHeight: 0 }}>
      {art}
    </Box>
  );
}
