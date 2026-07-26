import { memo } from "react";
import { Box, Container, IconButton, Stack, Typography } from "@mui/material";

import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

import { Link } from "react-scroll";

import personalInfo from "../../data/personalInfo";

import "./Footer.css";

const Footer = () => {
    return(
        <Box id="footer" component="footer" className="footer">
            <Container maxWidth="xl">
                <Typography variant="h4" fontWeight={700}>
                    {personalInfo.name}
                </Typography>
                <Typography color="text.secondary" mt={1} sx={{marginBottom: "20px"}}>
                    {personalInfo.role}
                </Typography>

                <Box sx={{display: "flex", justifyContent: "center"}}>
                <Stack direction="row" spacing={2} mt={4} className="socialIcons">
                    
                    <IconButton href={`mailto:${personalInfo.email}`} aria-label="Send Email">
                        <FaEnvelope />
                    </IconButton>
                    <IconButton href={personalInfo.linkedin} target="_blank" aria-label="LinkedIn Profile" rel="noopener noreferrer">
                        <FaLinkedin />
                    </IconButton>
                    <IconButton href={personalInfo.github} target="_blank" aria-label="GitHub Profile" rel="noopener noreferrer">
                        <FaGithub />
                    </IconButton>
                    
                </Stack>
                </Box>

                <Typography color="text.secondary" mt={4}>
                    © {new Date().getFullYear()} Chandrakiran Ayyappagari. All rights reserved.
                </Typography>

                <Typography color="text.secondary" mt={1}>
                    Designed & Built with React, Material UI & Framer Motion
                </Typography>
                <Typography color="text.secondary" mt={1}>
                    Open to Full Stack & Frontend Developer Opportunities
                </Typography>

                <Link to="home" smooth duration={600} offset={-80}>
                    <IconButton className="backTop" fontSize="large" aria-label="Back to top">
                        <KeyboardArrowUpRoundedIcon sx={{ fontSize: 30 }}/>
                    </IconButton>
                </Link>
            </Container>
        </Box>
    )
}

export default memo(Footer)