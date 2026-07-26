import { Box, Button, Container, Grid, IconButton, Stack, Typography } from "@mui/material";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion} from "framer-motion";

import { Link } from "react-scroll";

import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";

import personalInfo from "../../data/personalInfo"
import profile from "../../assets/images/profile.webp";
import './Hero.css'


const Hero = () => {
    return(
        <Box id="home" component="section" className="heroSection" 
        sx={{pt: {xs: "90px", md: "100px"}, background: `radial-gradient(circle at top right, rgba(99,102,241,.18), transparent 35%),
        radial-gradient(circle at bottom left, rgba(139,92,246,.12), transparent 30%)`}}>
            <Container maxWidth="xl">
                <Grid container alignItems="center" sx={{ py: {xs: 6, md: 7}}}>
                    {/* Left */}
                    
                    <Grid size={{xs: 12, md: 7}}>
                        <motion.div initial={{opacity:0, x: -60}} animate={{opacity:1, x: 0}} transition={{duration: 0.8}}>
                        <Typography variant="h6" sx={{color: "primary.main", fontWeight: 600, mb: 2}}>
                            👋 Hello, I'm
                        </Typography>

                        <Typography variant="h1" sx={{lineHeight: 1.1, mb: 1, fontSize: {xs: "2.8rem", md: "4.5rem",}}}>
                            {personalInfo.firstName}
                        </Typography>

                        <Typography variant="h2" sx={{lineHeight: 1, mb: 3, fontSize: {xs: "2rem", md: "3.5rem",}, color: "primary.main"}}>
                            {personalInfo.lastName}
                        </Typography>

                        <TypeAnimation sequence={["Full Stack Developer", 2000, 
                        "Frontend Developer", 2000, "Backend Developer", 2000, 
                        "React.js Developer", 2000, "Node.js Developer", 2000, 
                        "JavaScript Developer", 2000, "TypeScript Developer", 2000]}
                        wrapper="span" speed={40} repeat={Infinity}
                        className="typingText" />

                        <Typography sx={{mt: 4, maxWidth: 600, color: "text.secondary", lineHeight: 1.8, fontSize: "1.05rem", mx: {xs: "auto", md:0}}} >
                            I build responsive, scalable and user-friendly web applications 
                            using React.js, Node.js, Express.js and PostgreSQL.
                        </Typography>

                        <Typography sx={{mt: 3, color: "text.secondary", fontWeight: 500, textAlign:{ xs:"center", md:"left"}}}>
                            📍 {personalInfo.location}
                        </Typography>

                        <motion.div initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{delay: .5}}>
                        <Stack sx={{display: "flex", flexDirection:{xs: "column", sm: "row"},justifyContent:{xs:"center",sm: "center", md: "flex-start"}, alignItems:"center", mt: 5, gap: 2}}>
                            <Button variant="contained" size="large" href={personalInfo.resume} download 
                              endIcon={<DownloadRoundedIcon />} 
                              sx={{py: 1.5, px: 4, borderRadius: "14px", width: "240px",
                              textTransform: "none", fontWeight: 600,
                              transition: "transform .3s, box-shadow .3s", "&:hover": {transform: "translateY(-4px)", boxShadow: "0 15px 30px rgba(99,102,241,.30)"}}}
                              aria-label="Download Resume">
                                Download Resume
                            </Button>

                            <Link to="projects" smooth={true} duration={600} offset={-80}>
                                <Button 
                                variant="outlined" size="large" endIcon={<ArrowOutwardRoundedIcon />}
                                sx={{ width: "240px", py: 1.5, px: 4, borderRadius: "14px",  textTransform: "none", fontWeight: 600,
                                transition: "transform .3s, box-shadow .3s", "&:hover": {transform: "translateY(-4px)", boxShadow: "0 15px 30px rgba(99,102,241,.20)"}}}
                                aria-label="View Projects">
                                    View Projects
                                </Button>
                            </Link>
                        </Stack>
                        </motion.div>

                        <motion.div initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{delay: .8}}>
                        <Stack sx={{ display: 'flex', flexDirection: "row", justifyContent: {xs: "center", md: "flex-start"}, mt: 5, gap: 2, alignItems: "center"}}>
                            <IconButton href={`mailto:${personalInfo.email}`} target="_blank" sx={{width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center",}}
                            aria-label="Send Email" rel="noopener noreferrer">
                                <FaEnvelope size={24} style={{ display: "block" }}/>
                            </IconButton>

                            <IconButton href={personalInfo.linkedin} target="_blank" sx={{width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center",}}
                            aria-label="LinkedIn Profile" rel="noopener noreferrer">
                                <FaLinkedin size={24} style={{ display: "block" }}/>
                            </IconButton>
                            
                            <IconButton href={personalInfo.github} target="_blank" sx={{width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center",}}
                            aria-label="GitHub Profile" rel="noopener noreferrer">
                                <FaGithub size={24} style={{ display: "block" }}/>
                            </IconButton>
                        </Stack>
                        </motion.div>

                    </motion.div>
                    </Grid>
                    

                    {/* Right */}
                    <Grid size={{xs: 12, md: 5}}>
                        <Box className="heroImageWrapper">
                            <motion.div className="glowCircle" animate={{scale:[1,1.08,1], opacity:[.5,.8,.5]}} transition={{duration:5, repeat:Infinity}}/>
                            <Box className="imageContainer">
                                <motion.img width={420} height={520} src={profile} loading="eager" fetchPriority="high" alt="Chandrakiran Ayyappagari" className="heroImage" 
                                initial={{opacity: 0, scale: .8}} animate={{opacity: 1, scale: 1}} transition={{duration: .8, delay: .3}} /> 
                            </Box>
                        </Box>
                    </Grid>
                </Grid>

                <Box sx={{ display: { xs: "none", md: "block",}}} className="scrollIndicator">Scroll Down</Box>
            </Container>
        </Box>
    )
}

export default Hero;