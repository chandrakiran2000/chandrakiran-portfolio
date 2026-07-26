import { useState } from "react";
import { Box, Button, Card, CardContent, CardMedia, Chip, Container, Grid, Stack, Typography } from "@mui/material";
import { Dialog, DialogTitle, DialogContent, DialogActions, } from "@mui/material";

import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchRoundedIcon from "@mui/icons-material/LaunchRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import { motion } from "framer-motion";

import SectionTitle from "../SectionTitle/SectionTitle";
import projectsData from "../../data/projectsData";

import "./Projects.css"



const Projects = () => {
    const [openDialog, setOpenDialog] = useState(false);
    const [expandedProjects, setExpandedProjects] = useState({});

    const toggleDescription = (id) => {
        setExpandedProjects((prev) => ({
            ...prev, [id]: !prev[id]
        }))
    }
    
    return(
        <Box id="projects" component="section" className="projectsSection">
            <Container maxWidth="xl">
                <SectionTitle title="Projects" subTitle="Featured Projects"/>
                <Grid container spacing={4}>
                    {projectsData.map((project, index) => (
                        <Grid key={project.id} size={{xs: 12, lg: 6}}>
                            <motion.div initial={{opacity:0, y: 50}} whileInView={{opacity:1, y: 0}} viewport={{ once: true, amount: 0.2, }} transition={{duration: 0.8,delay: index * 0.15, ease: "easeOut",}}>
                                <Card elevation={0} className="projectCard">
                                    <CardMedia component="img" image={project.image} alt={project.title} height="260"  sx={{objectFit: "cover", objectPosition: "center top",}} loading="lazy"/>
                                    <CardContent sx={{display: "flex", flexDirection: "column", flexGrow: 1,}}>
                                        <Typography variant="h5"  sx={{mb: 2,fontWeight: 700}}>
                                            {project.title}
                                        </Typography>

                                        <Box sx={{ flexGrow: 1, mb: 3 }}>
                                        <Typography color="text.secondary" className={expandedProjects[project.id] ? "projectDescription": "projectDescription clamp"} >
                                            {project.description}
                                        </Typography>

                                        {project.description.length > 120 && 
                                        <Button variant="text" size="small" color="primary" sx={{ p: 0, mt: 1, minWidth: "auto", fontWeight: 600 }} onClick={() => toggleDescription(project.id)} className={expandedProjects[project.id] ? "projectDescription": "projectDescription clamp"} >
                                            {expandedProjects[project.id] ? "Read Less" : "Read More"}
                                        </Button>
                                        }
                                        </Box>

                                        <Stack direction="row" flexWrap="wrap" useFlexGap justifyContent={{xs:"center", md:"flex-start",}} sx={{flexWrap: "wrap", mt: 2, mb: 2, gap: 1}} >
                                            {project.technologies.map((tech) => (
                                                <Chip key={tech} label={tech} sx={{height: 32, fontWeight:500}} size="small" variant="outlined" color="primary" />
                                            ) )}
                                        </Stack>

                                        <Stack direction="row" spacing={2} sx={{flexWrap: "wrap", mt: "auto",}} flexWrap="wrap" useFlexGap>
                                            { project.live ? 
                                                <Button variant="contained" href={project.live} target="_blank" rel="noopener noreferrer" startIcon={<LaunchRoundedIcon/>}
                                                sx={{transition:"transform .3s, box-shadow .3s", "&:hover":{transform:"translateY(-4px)", boxShadow:"0 15px 30px rgba(99,102,241,.30)"}}}
                                                aria-label={`Open ${project.title} Live Demo`}>
                                                    Live Demo
                                                </Button> 
                                                :
                                                <Button variant="contained" onClick={() => setOpenDialog(true)} startIcon={<LaunchRoundedIcon/>}
                                                sx={{transition:"transform .3s, box-shadow .3s", "&:hover":{transform:"translateY(-4px)", boxShadow:"0 15px 30px rgba(99,102,241,.30)"}}}
                                                aria-label={`Open ${project.title} Live Demo`}>
                                                    Live Demo
                                                </Button>
                                            }

                                            { project.github ? <Button variant="outlined" href={project.github} target="_blank" rel="noopener noreferrer" startIcon={<GitHubIcon/>}
                                            sx={{minWidth:150, transition:"transform .3s, box-shadow .3s", "&:hover":{transform:"translateY(-4px)", boxShadow:"0 12px 25px rgba(99,102,241,.20)"}}}
                                            aria-label={`Open ${project.title} GitHub Repository`}>
                                                GitHub
                                            </Button> 
                                             :
                                             <Button variant="outlined" onClick={() => setOpenDialog(true)} rel="noopener noreferrer" startIcon={<GitHubIcon/>}
                                            sx={{minWidth:150, transition:"transform .3s, box-shadow .3s", "&:hover":{transform:"translateY(-4px)", boxShadow:"0 12px 25px rgba(99,102,241,.20)"}}}
                                            aria-label={`Open ${project.title} GitHub Repository`}>
                                                GitHub
                                            </Button>
                                            
                                            }
                                        </Stack>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="xs" fullWidth
            aria-labelledby="internship-dialog-title">
                <DialogTitle id="internship-dialog-title" sx={{display: "flex", alignItems: "center", gap: 1, fontWeight: 700}}>
                    <InfoOutlinedIcon color="primary" />
                    Internship Project
                </DialogTitle>

                <DialogContent>
                    <Typography>
                        This project was developed during my internship at
                        <strong> Huewine Technologies</strong> Since it is an internal 
                        company application, the source code and live demo are not publicly available.
                    </Typography>
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)} aria-label="Close dialog">
                        Close
                    </Button>
                </DialogActions>
            </Dialog>

        </Box>

    )
}

export default Projects