import { useMemo, useState, useEffect } from "react";

import { ThemeProvider as MuiThemeProvider, CssBaseline  } from "@mui/material";

import darkTheme from "./darkTheme";
import lightTheme from "./lightTheme";
import { ThemeContext } from "./ThemeContext";

const ThemeProvider = ({ children }) =>{

    const [mode, setMode] = useState(() => {
        return localStorage.getItem("theme") || "dark"
    })

    useEffect(() => {
        localStorage.setItem("theme", mode)
    }, [mode])

    const toggleTheme = () => {
        setMode((prev) => (prev === "dark" ? "light" : "dark"))
    }

    const theme = useMemo(() => {
        return mode === "dark" ? darkTheme : lightTheme;
    }, [mode])

    return(
        <ThemeContext.Provider value={{mode, toggleTheme}}>
            <MuiThemeProvider theme={theme}>
                <CssBaseline />
                { children }
            </MuiThemeProvider>
        </ThemeContext.Provider>
    )
}

export default ThemeProvider