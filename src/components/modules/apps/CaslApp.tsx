"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Box,
  Breadcrumbs,
  Button,
  CardContent,
  CardHeader,
  Divider,
  List,
  ListItem,
  Typography,
} from "@mui/material";
import { IconCircle } from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";

type Role = "Admin" | "Manager" | "Subscriber";

const ADDRESSES = [
  "New York, 5684 Max Summit",
  "Manhatten York, 5684 Max Summit",
  "Canada street York, 5684 Max Summit",
  "Delhi street, 5684 Max Summit",
  "UP Chawk, 5684 Max Summit",
];

function permissionsFor(role: Role) {
  return {
    canEdit: role === "Admin" || role === "Manager",
    canDelete: role === "Admin",
  };
}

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
      <Typography variant="h4" fontWeight={600} sx={{ mb: 0 }}>
        Rollbase Access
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
        <Typography color="textPrimary">CASL</Typography>
      </Breadcrumbs>
    </Box>
  );
}

export default function CaslApp() {
  const [role, setRole] = useState<Role>("Admin");
  const { canEdit, canDelete } = useMemo(() => permissionsFor(role), [role]);

  const roles: Role[] = ["Admin", "Manager", "Subscriber"];

  return (
    <Box>
      <PageHeader />

      <BlankCard>
        <CardHeader
          title="Permission Base Access with CASL"
          sx={{
            px: 3,
            py: 2,
            "& .MuiCardHeader-title": { fontSize: "1.125rem" },
          }}
        />
        <Divider />
        <CardContent sx={{ p: "30px", "&:last-child": { pb: 3 } }}>
          <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
            {roles.map((r) => (
              <Button
                key={r}
                variant={role === r ? "contained" : "outlined"}
                color="primary"
                onClick={() => setRole(r)}
                sx={{
                  borderRadius: "25px",
                  boxShadow: "none",
                  ...(role !== r && {
                    "&:hover": {
                      bgcolor: "primary.main",
                      color: "#fff",
                    },
                  }),
                }}
              >
                {r}
              </Button>
            ))}
          </Box>

          <Box
            sx={{
              mt: 2,
              p: 2,
              bgcolor: "primary.light",
              borderRadius: "18px",
              minHeight: 56,
            }}
          >
            {canEdit && (
              <Typography variant="body1" color="textPrimary">
                CanEdit
              </Typography>
            )}
            {canDelete && (
              <Typography variant="body1" color="textPrimary">
                CanDelete
              </Typography>
            )}
          </Box>

          <List sx={{ mt: 1, py: 1 }}>
            {ADDRESSES.map((address) => (
              <ListItem
                key={address}
                sx={{
                  px: 2,
                  py: 1,
                  display: "flex",
                  justifyContent: "flex-start",
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 1,
                    width: "100%",
                    flexWrap: "wrap",
                  }}
                >
                  <Typography variant="body1" color="textPrimary">
                    {address}
                  </Typography>
                  {canEdit && (
                    <Button
                      size="small"
                      color="primary"
                      sx={{
                        borderRadius: "25px",
                        px: "15px",
                        py: "5px",
                        bgcolor: "primary.light",
                        boxShadow: "none",
                        "&:hover": {
                          bgcolor: "primary.main",
                          color: "#fff",
                        },
                      }}
                    >
                      Can-edit
                    </Button>
                  )}
                  {canDelete && (
                    <Button
                      size="small"
                      color="primary"
                      sx={{
                        borderRadius: "25px",
                        px: "15px",
                        py: "5px",
                        bgcolor: "primary.light",
                        boxShadow: "none",
                        "&:hover": {
                          bgcolor: "primary.main",
                          color: "#fff",
                        },
                      }}
                    >
                      Can-delete
                    </Button>
                  )}
                </Box>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </BlankCard>
    </Box>
  );
}
