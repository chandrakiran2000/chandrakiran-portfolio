import { useState, useEffect } from "react";
import { Link,  } from "react-scroll";
import { motion } from "framer-motion";
import { AppBar, Avatar, Box, Button, Container, Divider, Drawer, IconButton, List, ListItemButton, ListItemText, Toolbar, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu"
import CloseIcon from "@mui/icons-material/Close";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";

import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";

import { useTheme } from "@mui/material/styles";
import { useThemeContext } from "../../theme/ThemeContext";


import navLinks from "../../data/navLinks"

import profile from "../../assets/images/profile.webp";

import './Navbar.css'
import personalInfo from "../../data/personalInfo";


const Navbar = () => {
  const { mode, toggleTheme } = useThemeContext()
  const theme = useTheme()

    const [openDrawer, setOpenDrawer] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false);

    const [activeSection, setActiveSection] = useState("home");

    

    useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);

        const scrollPosition = window.scrollY + 120;


        navLinks.forEach((item) => {
          const section = document.getElementById(item.path);

            if (
              section &&
              scrollPosition >= section.offsetTop &&
              scrollPosition < section.offsetTop + section.offsetHeight
            ) {
              setActiveSection(item.path);
            }
          
        });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      component={motion.header}

      initial = {{y: -100}}

      animate = {{y: 0}}

      transition={{duration: .6, ease: "easeOut"}}

      sx={{
        // background: isScrolled ? "rgba(15,23,42,0.75)" : "rgba(255,255,255,0.08)",
        background: isScrolled ? mode === "dark" ? "rgba(15,23,42,0.72)" : "rgba(255,255,255,0.35)" : theme.palette.background.paper,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: mode === "dark" ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(15,23,42,.08)",
        transition: ".35s",
        transform: isScrolled ? "scale(.985)" : "scale(1)",
        boxShadow: isScrolled ? "0 10px 30px rgba(0,0,0,.12)" : "0 4px 20px rgba(0,0,0,.06)",
      }}
    >
        <Container maxWidth="xl">
            <Toolbar disableGutters sx={{height: isScrolled ? 70 : 80, px:{xs: 2, md: 1, lg: 0}, transition: ".35s" ,display: "flex", justifyContent: "space-between", alignItems: "center",}}>
                <Link to="home" aria-label="Go to Home section" smooth duration={500} offset={-80}>
                  {/* <Typography variant="h5" className="logo"> {"<CK/>"} </Typography> */}
                  <Box sx={{display: "flex", alignItems: "center", gap: 1.5, cursor: "pointer"}}>
                    <Box component="img" src="/favicon.webp" alt="CK Logo" sx={{width: {xs: 40, md: 34, lg: 42}, height: {xs: 40, md: 34, lg: 42}, objectFit: "contain", flexShrink:0}}/>
                    <Typography variant="h5" className="logo" sx={{color: "text.primary", fontSize:{xs: "1.4rem", md:"1.2rem", lg:"2.2rem"},fontWeight :700}}>
                      Chandrakiran
                    </Typography>
                  </Box>
                </Link>
                <Box className="navLinks" sx={{display:{xs: "none", md: "flex"}, alignItems: "center", gap: {md:2, lg: 4}}}>
                    {navLinks.map((item) => (
                      <Link key={item.id} to={item.path}  smooth={true} offset={-70} duration={500}>
                        <Typography className={`navItem ${activeSection === item.path ? "activeNav" : ""}`}
                        sx={{color:"text.primary", fontSize:{ md:"0.85rem", lg:"1rem"}}}>
                          {item.title}  
                        </Typography>
                      </Link>
                    ))}
                </Box>

                <IconButton onClick={toggleTheme} sx={{display: {xs: "none", md: "flex"},
                mr: {md:1, lg:2}, border: "1px solid", borderColor: "divider", transition: ".3s",
                "&:hover": {transform: "rotate(180deg)", backgroundColor: "primary.main",color: "#fff",}  
                }} aria-label="Toggle theme">
                  {mode === "dark" ? ( <LightModeRoundedIcon /> ) : ( <DarkModeRoundedIcon /> )}
                </IconButton>

                <Button variant="contained" className="resumeButton" href="/resume/Chandrakiran_Resume.pdf" download startIcon={<DownloadRoundedIcon/>} 
                sx={{height:48, display: {xs: "none", md: "inline-flex",}, px:{md:2, lg:3},  fontSize:{md:".9rem", lg:"1rem"},
                minWidth:{md:110, lg:170}, "&:hover":{transform:"translateY(-3px)", boxShadow:"0 12px 25px rgba(99,102,241,.35)"}, transition:".3s"}}
                aria-label="Download Resume"> 
                  Resume 
                </Button>
                <IconButton onClick={() => setOpenDrawer(true)} sx={{display: {xs: "flex", md: "none"}}} aria-label="Open navigation menu"> 
                  <MenuIcon sx={{color:"text.primary", fontSize:34}}/> 
                </IconButton>
            </Toolbar>

            <Drawer anchor="right" open={openDrawer} onClose={()=> setOpenDrawer(false)} ModalProps={{disableScrollLock: true,}}
              PaperProps={{sx: {width: {xs: "85%", sm: 320},  height: "calc(100% - 32px)",  bgcolor: "background.paper", backgroundImage: "none", borderRadius: "28px", overflow: "hidden", border: "1px solid", borderColor: "divider", boxShadow: "0 25px 60px rgba(0,0,0,.18)",}}}
              slotProps={{backdrop: {sx : {backdropFilter: "blur(8px)",  backgroundColor: "rgba(0,0,0,.25)",}}}}
              >
                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", p: 2}}>
                  
                  <Box>
                    <Avatar src={profile} sx={{width: 60, height: 55, mb: 1, boxShadow:"0 0 20px rgba(99,102,241,.4)"}} />
                    <Typography fontWeight={700}> Chandrakiran </Typography>
                    <Typography variant="body2" color="text.secondary"> Full Stack Developer </Typography>
                  </Box>

                  <IconButton onClick={() => setOpenDrawer(false)} aria-label="Close navigation menu"> <CloseIcon /> </IconButton>

                </Box>

                <Divider />

                <Box sx={{ mt:2}}>
                  <List>
                    {navLinks.map((item) => (
                      <Link key={item.id} to={item.path} smooth={true} offset={-70} duration={500}
                      onClick={() => setOpenDrawer(false)}
                       >
                        <ListItemButton className="drawerItem" sx={{bgcolor: activeSection === item.path ? "rgba(99,102,241,.15)" : "transparent",
                          color: activeSection === item.path ? "primary.main" : "text.primary", transition: ".3s", borderRadius: "12px",
                          mx: 1, mb: 5, "&:hover": {bgcolor: "rgba(99,102,241,.08)",}
                        }}>
                          <Box className="drawerIcon" sx={{mr: 2, display: "flex", alignItems: "center",
                            color: activeSection === item.path ? "primary.main" : "inherit",
                          }}>
                            {item.icon}
                          </Box> 
                          <ListItemText primary={item.title}sx={{"& .MuiTypography-root": { fontWeight: activeSection === item.path ? 700 : 500}}}/> 
                        </ListItemButton>
                      </Link>
                    ))}
                  </List>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{px: 2, mb: 2}}>
                  <Button fullWidth variant="outlined" onClick={toggleTheme} 
                  startIcon={mode === "dark" ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
                  aria-label="Toggle theme">
                    {mode === "dark" ? "Light Mode" : "Dark Mode"}
                  </Button>
                </Box>

                <Box sx={{px:2}}>
                  <Button fullWidth variant="contained" href="/resume/Chandrakiran_Resume.pdf" download endIcon={<DownloadRoundedIcon />} 
                  sx={{transition:".3s", "&:hover":{transform:"translateY(-3px)", boxShadow:"0 12px 25px rgba(99,102,241,.35)"}, }}
                  aria-label="Download Resume">
                    Download Resume
                  </Button>
                </Box>

                <Box sx={{mt: 4, display: "flex", justifyContent: "center", gap: 2}}>
                  <IconButton href={`mailto:${personalInfo.email}`} target="_blank" rel="noopener noreferrer" aria-label="Send Email"> <EmailRoundedIcon /> </IconButton>
                  <IconButton href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile"> <LinkedInIcon  /> </IconButton>
                  <IconButton href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile"> <GitHubIcon  /> </IconButton>
                </Box>

            </Drawer>
        </Container>
    </AppBar>
  );
}

export default Navbar;