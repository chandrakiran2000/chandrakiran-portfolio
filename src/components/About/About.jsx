import { Button, Box, Chip, Container, Grid, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";

import SectionTitle from "../SectionTitle/SectionTitle";
import "./About.css"
// import aboutImage from "../../assets/images/about.webp";
import aboutImage from "./../../assets/images/aboutImage.webp"
import personalInfo from "../../data/personalInfo";



const About = () => {
    return(
        <Box id="about" component="section" className="aboutSection">
            <Container maxWidth="xl">
                <SectionTitle title="About" subTitle="Know Me Better"/>
                <Grid container spacing={6} alignItems="center">
                    {/* Left */}
                    <Grid size={{xs: 12, md: 5}}>
                        <motion.div initial={{opacity:0, y: 50}} whileInView={{opacity:1, y: 0}} viewport={{ once: true,amount: 0.2, }} transition={{duration: 0.8, ease: "easeOut",}}>
                            <Box className="aboutImageWrapper">
                                <img src={aboutImage} alt="About  Chandrakiran Ayyappagari" loading="lazy" width="450" height="550" className="aboutImage" loading="eager" />
                            </Box>
                            
                        </motion.div>
                    </Grid>

                    {/* Right */}
                    <Grid size={{xs: 12, md: 7}}>
                        <motion.div initial={{opacity:0, y: 50}} whileInView={{opacity:1, y: 0}} viewport={{ once: true,amount: 0.2, }} transition={{duration: 0.8, ease: "easeOut",}}>
                            <Typography variant="h4" sx={{fontWeight: 700, mb: 3, lineHeight: 1.4}}>
                                Passionate Full Stack Developer focused on building modern,
                                scalable and user-friendly web applications.
                            </Typography>

                            <Typography sx={{color: "text.secondary", lineHeight: 1.9, mb: 4}}>
                                {/* I enjoy transforming ideas into real-world applications using
                                React.js, TypeScript, Node.js, Express.js and PostgreSQL. I completed my
                                internship at Huewine Technologies, where I contributed to an
                                HRMS project, and later developed a complete full-stack
                                E-commerce platform with authentication, role-based access,
                                Cloudinary integration and deployment on Vercel and Render.
                                <br /> */}

                                I enjoy building responsive, scalable and user-friendly web 
                                applications using React.js, Node.js, Express.js and PostgreSQL. 
                                During my internship at Huewine Technologies, I contributed to an HRMS project. 
                                I also independently developed Chandra Silks, a full-stack e-commerce platform 
                                featuring JWT authentication, role-based access, Cloudinary integration and 
                                deployment on Vercel and Render.
                            </Typography>
                        </motion.div>
                    </Grid>
                </Grid>

                <Grid container spacing={2} sx={{mt: 2}}>
                    <Grid size={{xs: 12, sm: 4}}>
                        <Box className="aboutCard">
                            <Typography variant="h4" fontWeight={700} color="primary.main">2+</Typography>
                            <Typography>Professional Projects</Typography>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4 }}>
                        <Box className="aboutCard">
                            <Typography variant="h4" fontWeight={700} color="primary.main">6</Typography>
                            <Typography>Months Internship</Typography>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4 }} >
                        <Box className="aboutCard">
                            <Typography variant="h4" fontWeight={700} color="primary.main">2</Typography>
                            <Typography>Years Industry Experience</Typography>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4 }} >
                        <Box className="aboutCard">
                            <Typography variant="h4" fontWeight={700} color="primary.main">1</Typography>
                            <Typography>Full Stack Application</Typography>
                        </Box>
                    </Grid>
                </Grid>

                <Stack direction="row" flexWrap="wrap" useFlexGap justifyContent={{xs:"center", md:"flex-start",}} gap={2} sx={{mt: 5, flexWrap: "wrap"}}>
                    <Chip label="React.js" color="primary" variant="outlined" sx={{ mr: 2, mt: 2 }}/>
                    <Chip label="Node.js" color="primary" variant="outlined" sx={{ mr: 2, mt: 2 }}/>
                    <Chip label="Express.js" color="primary" variant="outlined" sx={{ mr: 2, mt: 2 }}/>
                    <Chip label="PostgreSQL" color="primary" variant="outlined" sx={{ mr: 2, mt: 2 }}/>
                    <Chip label="Material UI" color="primary" variant="outlined" sx={{ mr: 2, mt: 2 }}/>
                    <Chip label="TypeScript" color="primary" variant="outlined" sx={{ mr: 2, mt: 2 }}/>
                </Stack>

                <Box sx={{mt: 5}}>
                    <Typography sx={{color: "text.secondary", mb: 2}}>
                        I'm always interested in exciting opportunities,
                        innovative projects and collaborating with great teams.
                    </Typography>
                    <Button variant="contained" size="large" href={`mailto:${personalInfo.email}`}
                    sx={{borderRadius: "14px", px: 4, py: 1.5, textTransform: "none", transition: ".3s", "&:hover": { transform: "translateY(-4px)",}}}
                    aria-label="Send Email">
                        Let's Connect
                    </Button>
                </Box>
            </Container>
        </Box>
    )
}
export default About