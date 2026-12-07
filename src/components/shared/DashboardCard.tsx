import React from "react";
import { Card, CardContent, Typography, Stack, Box } from "@mui/material";

type Props = {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode | any;
  footer?: React.ReactNode;
  cardheading?: string | React.ReactNode;
  headtitle?: string | React.ReactNode;
  headsubtitle?: string | React.ReactNode;
  children?: React.ReactNode;
  middlecontent?: string | React.ReactNode;
};

const DashboardCard = ({
  title,
  subtitle,
  children,
  action,
  footer,
  cardheading,
  headtitle,
  headsubtitle,
  middlecontent,
}: Props) => {
  return (
    <Card
      sx={{
        padding: 0,
        borderRadius: { xs: "14px", sm: "18px" },
        border: "none",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        minWidth: 0,
        width: "100%",
        boxShadow: "0 2px 6px rgba(37,83,185,.1)",
      }}
      elevation={0}
      variant={undefined}
    >
      {cardheading ? (
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography variant="h5">{headtitle}</Typography>
          <Typography variant="subtitle2" color="textSecondary">
            {headsubtitle}
          </Typography>
        </CardContent>
      ) : (
        <CardContent
          sx={{
            p: { xs: 2, sm: "22px" },
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            "&:last-child": { pb: { xs: 2, sm: "22px" } },
          }}
        >
          {title ? (
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "center" },
                mb: 2,
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                {title ? (
                  <Typography
                    variant="h5"
                    sx={{ fontSize: { xs: "1.05rem", sm: "1.25rem" } }}
                  >
                    {title}
                  </Typography>
                ) : (
                  ""
                )}

                {subtitle ? (
                  <Typography variant="subtitle2" color="textSecondary">
                    {subtitle}
                  </Typography>
                ) : (
                  ""
                )}
              </Box>
              {action}
            </Stack>
          ) : null}

          <Box
            sx={{
              flexGrow: 1,
              minWidth: 0,
              overflowX: "auto",
              borderRadius: "0 !important",
            }}
          >
            {children}
          </Box>
        </CardContent>
      )}

      {middlecontent}
      {footer}
    </Card>
  );
};

export default DashboardCard;
