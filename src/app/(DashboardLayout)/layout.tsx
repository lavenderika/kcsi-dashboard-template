"use client";

import { useState } from "react";
import { styled, Container, Box, IconButton } from "@mui/material";
import { IconSettings } from "@tabler/icons-react";
import Header from "@/app/(DashboardLayout)/layout/header/Header";
import Sidebar from "@/app/(DashboardLayout)/layout/sidebar/Sidebar";
import Footer from "./layout/footer/page";
import {
  NavigationLoadingOverlay,
  NavigationLoadingProvider,
} from "@/components/shared/NavigationLoading";
import ModuleRouteGuard from "@/components/modules/ModuleRouteGuard";
import BrandingSettings from "@/components/shared/BrandingSettings";
import { useLocale } from "@/app/context/LocaleContext";
import { useColorMode } from "@/app/context/ColorModeContext";
import { accentSoftRgba } from "@/utils/theme/accents";

const MainWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  minHeight: "100vh",
  width: "100%",
  padding: "12px",
  backgroundColor: theme.palette.background.default,
  boxSizing: "border-box",
  gap: "16px",
  [theme.breakpoints.up("sm")]: {
    padding: "16px",
    gap: "18px",
  },
  [theme.breakpoints.up("lg")]: {
    padding: "20px",
    gap: "20px",
  },
}));

const PageWrapper = styled("div")(() => ({
  display: "flex",
  flexGrow: 1,
  flexDirection: "column",
  zIndex: "auto",
  backgroundColor: "transparent",
  minWidth: 0,
  width: "100%",
  paddingBottom: "24px",
  position: "relative",
  gap: 0,
}));

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [brandingOpen, setBrandingOpen] = useState(false);
  const { t } = useLocale();
  const { accentMain } = useColorMode();

  return (
    <NavigationLoadingProvider>
      <MainWrapper className="mainwrapper">
        <Sidebar />
        <PageWrapper className="page-wrapper">
          <Box
            sx={{
              width: "100%",
              minWidth: 0,
              flex: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Header />

            {/* Gap between sticky header and page content */}
            <Container
              disableGutters
              maxWidth={false}
              sx={{
                width: "100%",
                maxWidth: "1200px",
                mx: "auto",
                px: { xs: 0.5, sm: 0 },
                // Restore spacing that was lost when duplicate `sx` overwrote pt
                pt: { xs: 2.5, sm: 3, md: 3.5 },
                pb: { xs: 2, sm: 3 },
                minHeight: { xs: "auto", md: "calc(100vh - 170px)" },
                flex: 1,
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  minWidth: 0,
                  minHeight: "100%",
                  // Horizontal safety for wide tables / grids on mobile
                  overflowX: "clip",
                }}
              >
                <ModuleRouteGuard>{children}</ModuleRouteGuard>
                <NavigationLoadingOverlay />
              </Box>
            </Container>
            <Footer />
          </Box>
        </PageWrapper>
        <IconButton
          aria-label={t("common.brandingSettings")}
          title={t("settings.title")}
          onClick={() => setBrandingOpen(true)}
          sx={{
            position: "fixed",
            right: { xs: 14, sm: 22 },
            bottom: { xs: 14, sm: 22 },
            width: { xs: 44, sm: 48 },
            height: { xs: 44, sm: 48 },
            bgcolor: "primary.main",
            color: "#fff",
            zIndex: 1300,
            boxShadow: `0 8px 18px ${accentSoftRgba(accentMain, 0.35)}`,
            "&:hover": { filter: "brightness(0.92)" },
          }}
        >
          <IconSettings size={22} stroke={1.7} />
        </IconButton>
        <BrandingSettings
          open={brandingOpen}
          onClose={() => setBrandingOpen(false)}
        />
      </MainWrapper>
    </NavigationLoadingProvider>
  );
}
