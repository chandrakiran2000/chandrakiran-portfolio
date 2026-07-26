import { createTheme } from "@mui/material/styles";

const darkTheme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#6366F1",
    },

    secondary: {
      main: "#8B5CF6",
    },

    background: {
      default: "#030712",
      paper: "#111827",
    },

    text: {
      primary: "#FFFFFF",
      secondary: "#CBD5E1",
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

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 14,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 24,
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
  },
});

export default darkTheme;