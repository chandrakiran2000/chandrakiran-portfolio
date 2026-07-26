import { createTheme } from "@mui/material/styles";

const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#6366F1",
      },
      secondary: {
        main: "#8B5CF6",
      },
      background: {
        default: mode === "dark" ? "#030712" : "#F8FAFC",
        paper: mode === "dark" ? "#111827" : "#FFFFFF",
      },
      text: {
        primary: mode === "dark" ? "#FFFFFF" : "#0F172A",
        secondary: mode === "dark" ? "#CBD5E1" : "#475569",
      },
    },

    typography: {
      fontFamily: "'Poppins', sans-serif",

      h1: {
        fontSize: "4rem",
        fontWeight: 700,
      },

      h2: {
        fontSize: "3rem",
        fontWeight: 700,
      },

      h3: {
        fontSize: "2rem",
        fontWeight: 600,
      },

      body1: {
        fontSize: "1rem",
      },

      button: {
        textTransform: "none",
        fontWeight: 600,
      },
    },

    shape: {
      borderRadius: 16,
    },
  });

export default getTheme;