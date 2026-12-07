"use client";

import {
  Avatar,
  AvatarGroup,
  Box,
  Chip,
  IconButton,
  LinearProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { IconCheck, IconDots, IconDotsVertical } from "@tabler/icons-react";
import { KcsiChildCard, KcsiPageHeader } from "./KcsiChrome";

const PRIMARY = "primary.main";

type StatusKey = "Active" | "Pending" | "Completed" | "Cancel";

const statusChipSx: Record<StatusKey, { bgcolor: string; color: string }> = {
  Active: { bgcolor: "success.light", color: "success.main" },
  Pending: { bgcolor: "warning.light", color: "warning.main" },
  Completed: { bgcolor: "primary.light", color: PRIMARY },
  Cancel: { bgcolor: "error.light", color: "error.main" },
};

const letterColors = ["#768B9E", "#FB977D", "primary.main", "#49BEFF", "#FA896B", "#13DEB9"];

function LetterAvatars({ letters }: { letters: string[] }) {
  return (
    <AvatarGroup
      max={5}
      sx={{
        justifyContent: "flex-start",
        "& .MuiAvatar-root": {
          width: 32,
          height: 32,
          fontSize: "0.75rem",
          fontWeight: 600,
          border: "2px solid #fff",
        },
      }}
    >
      {letters.map((letter, i) => (
        <Avatar
          key={`${letter}-${i}`}
          sx={{ bgcolor: letterColors[i % letterColors.length], color: "#fff" }}
        >
          {letter}
        </Avatar>
      ))}
    </AvatarGroup>
  );
}

function StatusChip({ status }: { status: StatusKey | string }) {
  const key = (status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()) as StatusKey;
  const normalized =
    key === "Active" || key === "Pending" || key === "Completed" || key === "Cancel"
      ? key
      : "Active";
  const label = status === status.toLowerCase() ? status : normalized;
  return (
    <Chip
      label={label}
      size="small"
      sx={{
        ...statusChipSx[normalized],
        fontWeight: 500,
        borderRadius: "6px",
        height: 24,
        "& .MuiChip-label": { px: 1.25 },
      }}
    />
  );
}

const tableA = [
  {
    name: "Sunil Joshi",
    role: "Web Designer",
    avatar: "/images/profile/user-1.jpg",
    project: "KCSI Portal",
    team: ["S", "D"],
    status: "Active" as StatusKey,
    budget: "$3.9k",
  },
  {
    name: "John Deo",
    role: "Project Manager",
    avatar: "/images/profile/user-2.png",
    project: "Ops Console",
    team: ["A", "X", "N"],
    status: "Pending" as StatusKey,
    budget: "$24.5k",
  },
  {
    name: "Nirav Joshi",
    role: "Frontend Engineer",
    avatar: "/images/profile/user-3.png",
    project: "Member Hub",
    team: ["X"],
    status: "Completed" as StatusKey,
    budget: "$12.8k",
  },
  {
    name: "Yuvraj Sheth",
    role: "Content Writer",
    avatar: "/images/profile/user-4.png",
    project: "Landing Toolkit",
    team: ["Y", "X"],
    status: "Active" as StatusKey,
    budget: "$2.4k",
  },
  {
    name: "Micheal Doe",
    role: "Graphic Designer",
    avatar: "/images/profile/user-5.png",
    project: "Campaign Studio",
    team: ["S"],
    status: "Cancel" as StatusKey,
    budget: "$9.3k",
  },
];

const tableB = [
  {
    name: "Olivia Rhye",
    avatar: "/images/profile/user-1.jpg",
    project: "Analytics Suite",
    users: ["/images/profile/user-2.png", "/images/profile/user-3.png", "/images/profile/user-4.png"],
    status: "active",
  },
  {
    name: "Barbara Steele",
    avatar: "/images/profile/user-2.png",
    project: "HR Workspace",
    users: ["/images/profile/user-6.jpg", "/images/profile/user-7.jpg"],
    status: "cancel",
  },
  {
    name: "Leonard Gordon",
    avatar: "/images/profile/user-3.png",
    project: "Finance Desk",
    users: ["/images/profile/user-1.jpg", "/images/profile/user-8.jpg", "/images/profile/user-9.jpg"],
    status: "active",
  },
  {
    name: "Evelyn Pope",
    avatar: "/images/profile/user-4.png",
    project: "Support Board",
    users: ["/images/profile/user-2.png", "/images/profile/user-3.png"],
    status: "pending",
  },
  {
    name: "Tommy Garner",
    avatar: "/images/profile/user-5.png",
    project: "Design System",
    users: ["/images/profile/user-6.jpg", "/images/profile/user-7.jpg", "/images/profile/user-8.jpg"],
    status: "cancel",
  },
  {
    name: "Isabel Williams",
    avatar: "/images/profile/user-6.jpg",
    project: "KCSI Template",
    users: ["/images/profile/user-9.jpg", "/images/profile/user-10.jpg"],
    status: "active",
  },
];

const teamChipColors: Record<string, { bgcolor: string; color: string }> = {
  Design: { bgcolor: "primary.light", color: PRIMARY },
  Product: { bgcolor: "grey.200", color: "text.primary" },
  Operations: { bgcolor: "error.light", color: "error.main" },
  Finance: { bgcolor: "info.light", color: "info.main" },
  "Customer Success": { bgcolor: "success.light", color: "success.main" },
};

const tableC = [
  {
    name: "Olivia Rhye",
    handle: "@rhye",
    avatar: "/images/profile/user-1.jpg",
    status: "active" as const,
    email: "olivia@ui.com",
    teams: ["Design", "Product"],
  },
  {
    name: "Barbara Steele",
    handle: "@steele",
    avatar: "/images/profile/user-2.png",
    status: "active" as const,
    email: "steele@ui.com",
    teams: ["Product", "Operations"],
  },
  {
    name: "Leonard Gordon",
    handle: "@gordon",
    avatar: "/images/profile/user-3.png",
    status: "offline" as const,
    email: "olivia@ui.com",
    teams: ["Finance", "Operations"],
  },
  {
    name: "Evelyn Pope",
    handle: "@pope",
    avatar: "/images/profile/user-4.png",
    status: "active" as const,
    email: "pope@ui.com",
    teams: ["Operations", "Design"],
  },
  {
    name: "Tommy Garner",
    handle: "@garner",
    avatar: "/images/profile/user-5.png",
    status: "active" as const,
    email: "garner@ui.com",
    teams: ["Design", "Customer Success"],
  },
  {
    name: "Isabel Williams",
    handle: "@williams",
    avatar: "/images/profile/user-6.jpg",
    status: "offline" as const,
    email: "williams@ui.com",
    teams: ["Customer Success"],
  },
];

const tableD = [
  {
    invoice: "INV-3066",
    name: "Olivia Rhye",
    email: "olivia@ui.com",
    avatar: "/images/profile/user-1.jpg",
    progress: 60,
  },
  {
    invoice: "INV-3067",
    name: "Barbara Steele",
    email: "steele@ui.com",
    avatar: "/images/profile/user-2.png",
    progress: 45,
  },
  {
    invoice: "INV-3068",
    name: "Leonard Gordon",
    email: "gordon@ui.com",
    avatar: "/images/profile/user-3.png",
    progress: 80,
  },
  {
    invoice: "INV-3069",
    name: "Evelyn Pope",
    email: "pope@ui.com",
    avatar: "/images/profile/user-4.png",
    progress: 30,
  },
  {
    invoice: "INV-3070",
    name: "Isabel Williams",
    email: "williams@ui.com",
    avatar: "/images/profile/user-6.jpg",
    progress: 95,
  },
];

const headCellSx = {
  fontWeight: 600,
  color: "text.primary",
  whiteSpace: "nowrap" as const,
};

export default function TablesBasicApp() {
  return (
    <Box>
      <KcsiPageHeader title="Basic Table" />

      <Box sx={{ mb: 3 }}>
        <KcsiChildCard title="Basic Table">
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={headCellSx}>Users</TableCell>
                  <TableCell sx={headCellSx}>Project Name</TableCell>
                  <TableCell sx={headCellSx}>Team</TableCell>
                  <TableCell sx={headCellSx}>Status</TableCell>
                  <TableCell sx={headCellSx}>Budget</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tableA.map((row) => (
                  <TableRow key={row.name} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <Avatar src={row.avatar} alt={row.name} sx={{ width: 40, height: 40 }} />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {row.name}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {row.role}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2">{row.project}</Typography>
                    </TableCell>
                    <TableCell>
                      <LetterAvatars letters={row.team} />
                    </TableCell>
                    <TableCell>
                      <StatusChip status={row.status} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {row.budget}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </KcsiChildCard>
      </Box>

      <Box sx={{ mb: 3 }}>
        <KcsiChildCard title="Basic Table">
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={headCellSx}>User</TableCell>
                  <TableCell sx={headCellSx}>Project Name</TableCell>
                  <TableCell sx={headCellSx}>Users</TableCell>
                  <TableCell sx={headCellSx}>Status</TableCell>
                  <TableCell sx={headCellSx} />
                </TableRow>
              </TableHead>
              <TableBody>
                {tableB.map((row) => (
                  <TableRow key={row.name} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <Avatar src={row.avatar} alt={row.name} sx={{ width: 36, height: 36 }} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {row.name}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2">{row.project}</Typography>
                    </TableCell>
                    <TableCell>
                      <AvatarGroup
                        max={3}
                        sx={{
                          justifyContent: "flex-start",
                          "& .MuiAvatar-root": { width: 32, height: 32, border: "2px solid #fff" },
                        }}
                      >
                        {row.users.map((src) => (
                          <Avatar key={src} src={src} />
                        ))}
                      </AvatarGroup>
                    </TableCell>
                    <TableCell>
                      <StatusChip status={row.status} />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton size="small">
                        <IconDotsVertical size={18} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </KcsiChildCard>
      </Box>

      <Box sx={{ mb: 3 }}>
        <KcsiChildCard title="Basic Table">
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={headCellSx}>Customer</TableCell>
                  <TableCell sx={headCellSx}>Status</TableCell>
                  <TableCell sx={headCellSx}>Email Address</TableCell>
                  <TableCell sx={headCellSx}>Teams</TableCell>
                  <TableCell sx={headCellSx} />
                </TableRow>
              </TableHead>
              <TableBody>
                {tableC.map((row) => (
                  <TableRow key={row.name} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                        <Avatar src={row.avatar} alt={row.name} sx={{ width: 40, height: 40 }} />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {row.name}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {row.handle}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor: row.status === "active" ? "success.main" : "grey.400",
                          }}
                        />
                        <Typography variant="subtitle2" sx={{ textTransform: "capitalize" }}>
                          {row.status}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2">{row.email}</Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap" }}>
                        {row.teams.map((team) => (
                          <Chip
                            key={team}
                            label={team}
                            size="small"
                            sx={{
                              ...teamChipColors[team],
                              fontWeight: 500,
                              borderRadius: "6px",
                              height: 24,
                            }}
                          />
                        ))}
                      </Stack>
                    </TableCell>
                    <TableCell align="right">
                      <IconButton size="small">
                        <IconDots size={18} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </KcsiChildCard>
      </Box>

      <KcsiChildCard title="Basic Table">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={headCellSx}>Invoice</TableCell>
                <TableCell sx={headCellSx}>Status</TableCell>
                <TableCell sx={headCellSx}>Customer</TableCell>
                <TableCell sx={headCellSx}>Progress</TableCell>
                <TableCell sx={headCellSx} />
              </TableRow>
            </TableHead>
            <TableBody>
              {tableD.map((row) => (
                <TableRow key={row.invoice} hover>
                  <TableCell>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {row.invoice}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      icon={<IconCheck size={14} />}
                      label="paid"
                      size="small"
                      sx={{
                        bgcolor: "primary.light",
                        color: PRIMARY,
                        fontWeight: 500,
                        borderRadius: "6px",
                        height: 24,
                        "& .MuiChip-icon": { color: PRIMARY, ml: 0.75 },
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                      <Avatar src={row.avatar} alt={row.name} sx={{ width: 40, height: 40 }} />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {row.name}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          {row.email}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ minWidth: 180 }}>
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                      <LinearProgress
                        variant="determinate"
                        value={row.progress}
                        sx={{
                          flex: 1,
                          height: 6,
                          borderRadius: 3,
                          bgcolor: "grey.200",
                          "& .MuiLinearProgress-bar": { bgcolor: PRIMARY, borderRadius: 3 },
                        }}
                      />
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, minWidth: 40 }}>
                        {row.progress}%
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small">
                      <IconDotsVertical size={18} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </KcsiChildCard>
    </Box>
  );
}
