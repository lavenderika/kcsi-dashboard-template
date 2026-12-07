import { BorderClear } from "@mui/icons-material";
import { createTheme } from "@mui/material/styles";
import { Plus_Jakarta_Sans } from "next/font/google";


export const plus = Plus_Jakarta_Sans({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    display: "swap",
    fallback: ["Helvetica", "Arial", "sans-serif"],
});

const baselightTheme = createTheme({
    direction: "ltr",
    palette: {
        primary: {
            main: "#0085db",
            light: "#e5f3fb",
            dark: "#0085db",
        },
        secondary: {
            main: "#707a82",
            light: "#e7ecf0",
            dark: "#707a82",
        },
        success: {
            main: "#4bd08b",
            light: "#dffff3",
            dark: "#4bd08b",
            contrastText: "#ffffff",
        },
        info: {
            main: "#46caeb",
            light: "#e1f5fa",
            dark: "#46caeb",
            contrastText: "#ffffff",
        },
        error: {
            main: "#fb977d",
            light: "#ffede9",
            dark: "#fb977d",
            contrastText: "#ffffff",
        },
        warning: {
            main: "#f8c076",
            light: "#fff6ea",
            dark: "#f8c076",
            contrastText: "#ffffff",
        },
        grey: {
            100: "#F2F6FA",
            200: "#f0f5f9",
            300: "#DFE5EF",
            400: "#7C8FAC",
            500: "#5A6A85",
            600: "#111c2d",
        },
        text: {
            primary: "#111c2d",
            secondary: "#707a82",

        },
        action: {
            disabledBackground: "rgba(73,82,88,0.12)",
            hoverOpacity: 0.02,
            hover: "#f6f9fc",
        },
        divider: "#e5eaef",
        background: {
            default: "#F0F5F9",
            paper: "#ffffff",
        },
    },
    typography: {
        fontFamily: plus.style.fontFamily,
        h1: {
            fontWeight: 600,
            fontSize: "2.25rem",
            lineHeight: "2.75rem",
            fontFamily: plus.style.fontFamily,
        },
        h2: {
            fontWeight: 600,
            fontSize: "1.875rem",
            lineHeight: "2.25rem",
            fontFamily: plus.style.fontFamily,
        },
        h3: {
            fontWeight: 600,
            fontSize: "1.5rem",
            lineHeight: "1.75rem",
            fontFamily: plus.style.fontFamily,
        },
        h4: {
            fontWeight: 600,
            fontSize: "1.3125rem",
            lineHeight: "1.6rem",
        },
        h5: {
            fontWeight: 600,
            fontSize: "1.125rem",
            lineHeight: "1.6rem",
        },
        h6: {
            fontWeight: 600,
            fontSize: "1rem",
            lineHeight: "1.2rem",
        },
        button: {
            textTransform: "capitalize",
            fontWeight: 400,
        },
        body1: {
            fontSize: "0.875rem",
            fontWeight: 400,
            lineHeight: "1.334rem",
        },
        body2: {
            fontSize: "0.75rem",
            letterSpacing: "0rem",
            fontWeight: 400,
            lineHeight: "1rem",
        },
        subtitle1: {
            fontSize: "0.875rem",
            fontWeight: 400,
        },
        subtitle2: {
            fontSize: "0.875rem",
            fontWeight: 400,
        },
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                ".MuiPaper-elevation9, .MuiPopover-root .MuiPaper-elevation": {
                    boxShadow: "0 2px 6px rgba(37,83,185,.1) !important",
                },
                // Do not force radius on every Box — nested boxes clipped text/scrollbars.
                // Outer cards/papers keep their own borderRadius via MuiCard / component sx.
                ".theme-timeline .MuiTimelineOppositeContent-root": {
                    minWidth: "90px",
                },
                ".rounded-bars .apexcharts-bar-series.apexcharts-plot-series .apexcharts-series path": {
                    clipPath: "inset(0 0 5% 0 round 20px)",
                },

                a: {
                    color: "inherit",
                    textDecoration: "none !important",
                },
                "a:hover, a:focus, a:active, a:visited": {
                    textDecoration: "none !important",
                },
                ".simplebar-track": {
                    backgroundColor: "transparent !important",
                },
                ".simplebar-track.simplebar-vertical, .simplebar-track.simplebar-horizontal":
                    {
                        backgroundColor: "rgba(15,23,42,0.04) !important",
                    },
                ".simplebar-scrollbar:before": {
                    background: "rgba(90,106,133,0.45) !important",
                },
                ".simplebar-scrollbar.simplebar-visible:before": {
                    background: "rgba(90,106,133,0.65) !important",
                },
                "*::-webkit-scrollbar": {
                    width: 8,
                    height: 8,
                },
                "*::-webkit-scrollbar-track": {
                    background: "rgba(15,23,42,0.04)",
                },
                "*::-webkit-scrollbar-thumb": {
                    background: "rgba(90,106,133,0.4)",
                    borderRadius: 8,
                },
                img: {
                    maxWidth: "100%",
                    height: "auto",
                },
                // Prevent wide content from forcing horizontal page scroll on mobile
                "html, body": {
                    overflowX: "hidden",
                    maxWidth: "100%",
                },
            },
        },
        MuiTableContainer: {
            styleOverrides: {
                root: {
                    overflowX: "auto",
                    WebkitOverflowScrolling: "touch",
                    maxWidth: "100%",
                },
            },
        },
        MuiFormLabel: {
            styleOverrides: {
                root: ({ theme }) => ({
                    color: theme.palette.text.primary,
                }),
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: "18px",
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    boxShadow: "none",
                    borderRadius: "25px",
                },
                text: {
                    padding: "5px 15px",
                },
                outlined: {
                    borderColor: "#e5eaef",
                    "&:hover": {
                        borderColor: "#DFE5EF",
                        backgroundColor: "#f6f9fc",
                    },
                },
            },
        },
        MuiFab: {
            styleOverrides: {
                root: {
                    boxShadow: "none",
                    "&:active": {
                        boxShadow: "none",
                    },
                    "&:hover": {
                        boxShadow: "none",
                    },
                },
                sizeSmall: {
                    width: 30,
                    height: 30,
                    minHeight: 30,
                },
            },
        },
        MuiButtonGroup: {
            styleOverrides: {
                root: {
                    boxShadow: "none",
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: "25px",
                    backgroundColor: "#fff",
                    "& .MuiOutlinedInput-notchedOutline": {
                        borderRadius: "25px",
                        borderColor: "#e5eaef",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#DFE5EF",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "var(--kcsi-primary, #0085db)",
                        borderWidth: "1px",
                    },
                },
                input: {
                    padding: "11px 16px",
                },
            },
        },
    },
});

export { baselightTheme };