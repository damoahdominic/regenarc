"use client";

import { createTheme } from "@mui/material/styles";

const earth = {
  loam: "#3D2C1E",
  bark: "#5A4332",
  stone50: "#FAF8F5",
  stone100: "#F1ECE3",
  stone200: "#E0D7C7",
  stone400: "#A89C87",
  stone700: "#5C5447",
  stone900: "#2A2520",
  forest: "#2F5A3F",
  forestDark: "#234630",
  moss: "#7A8F5A",
  amber: "#C18B3F",
  cream: "#FFFBF3",
};

const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: earth.forest,
      dark: earth.forestDark,
      contrastText: "#ffffff",
    },
    secondary: {
      main: earth.amber,
      contrastText: earth.stone900,
    },
    background: {
      default: earth.stone50,
      paper: earth.cream,
    },
    text: {
      primary: earth.stone900,
      secondary: earth.stone700,
    },
    divider: earth.stone200,
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily:
      'var(--font-geist-sans), system-ui, -apple-system, "Segoe UI", sans-serif',
    h1: {
      fontFamily:
        'var(--font-geist-sans), system-ui, -apple-system, sans-serif',
      fontWeight: 600,
      letterSpacing: "-0.025em",
      lineHeight: 1.05,
    },
    h2: {
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.15,
    },
    h3: {
      fontWeight: 600,
      letterSpacing: "-0.015em",
    },
    h4: {
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: {
      textTransform: "none",
      fontWeight: 500,
      letterSpacing: 0,
    },
    overline: {
      fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
      fontWeight: 500,
      letterSpacing: "0.15em",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: earth.stone50,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingLeft: 24,
          paddingRight: 24,
          paddingTop: 10,
          paddingBottom: 10,
        },
        sizeLarge: {
          paddingLeft: 28,
          paddingRight: 28,
          paddingTop: 12,
          paddingBottom: 12,
          fontSize: "1rem",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        fullWidth: true,
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          borderRadius: 10,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});

export default theme;
