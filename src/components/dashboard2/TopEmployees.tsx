"use client";

import {
  Avatar,
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import DashboardCard from "@/components/shared/DashboardCard";

const employees = [
  {
    name: "Mark J. Freeman",
    role: "Developer",
    rate: "$80/hour",
    skill: "HTML",
    status: "Available",
    bgcolor: "#dffff3",
    color: "#4bd08b",
    avatar: "/images/profile/user-2.png",
  },
  {
    name: "Nina R. Oldman",
    role: "Designer",
    rate: "$70/hour",
    skill: "JavaScript",
    status: "On Holiday",
    bgcolor: "primary.light",
    color: "primary.main",
    avatar: "/images/profile/user-3.png",
  },
  {
    name: "Arya H. Shah",
    role: "Developer",
    rate: "$40/hour",
    skill: "React",
    status: "Absent",
    bgcolor: "#ffede9",
    color: "#fb977d",
    avatar: "/images/profile/user-4.png",
  },
  {
    name: "June R. Smith",
    role: "Designer",
    rate: "$20/hour",
    skill: "Vuejs",
    status: "On Leave",
    bgcolor: "#fff6ea",
    color: "#f8c076",
    avatar: "/images/profile/user-5.png",
  },
  {
    name: "Deo K. Luis",
    role: "Developer",
    rate: "$65/hour",
    skill: "Angular",
    status: "Available",
    bgcolor: "#dffff3",
    color: "#4bd08b",
    avatar: "/images/profile/user-1.png",
  },
];

const TopEmployees = () => {
  return (
    <DashboardCard title="Top Employees">
      <Box sx={{ overflowX: "auto", mt: -2 }}>
        <Table
          sx={{
            whiteSpace: "nowrap",
            minWidth: 560,
            "& .MuiTableCell-root": {
              borderBottom: "0px solid",
              padding: "14px",
            },
          }}
        >
          <TableHead>
            <TableRow>
              {["Profile", "Hour Rate", "Skills", "Status"].map((h) => (
                <TableCell key={h}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {h}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((row) => (
              <TableRow key={row.name} hover>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Avatar src={row.avatar} sx={{ width: 50, height: 50 }} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {row.name}
                      </Typography>
                      <Typography variant="subtitle2" color="textSecondary" sx={{ fontSize: 12 }}>
                        {row.role}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {row.rate}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    variant="subtitle1"
                    color="textSecondary"
                    sx={{ fontWeight: 600, display: "inline-block" }}
                  >
                    {row.skill}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={row.status}
                    size="small"
                    sx={{
                      borderRadius: "16px",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      bgcolor: row.bgcolor,
                      color: row.color,
                      border: "1px solid",
                      borderColor: row.color,
                      height: 24,
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </DashboardCard>
  );
};

export default TopEmployees;
