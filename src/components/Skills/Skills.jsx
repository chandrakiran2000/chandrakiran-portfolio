import { memo } from "react";
import { Box, Chip, Container, Grid, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";

import SectionTitle from "../SectionTitle/SectionTitle";
import skillsData from "../../data/skillsData.jsx"

import "./Skills.css"


const Skills = () => {
    return(
        <Box id="skills" component="section" className="skillsSection">
            <Container maxWidth="xl">
                <SectionTitle title="Skills" subTitle="Technologies I Work With"/>
                <Grid container spacing={4} >
                    {skillsData.map((category, index) => (
                        <Grid key={category.category} size={{xs: 12, md: 6}}>
                            <motion.div initial={{opacity:0, y: 50}} whileInView={{opacity:1, y: 0}} viewport={{ once: true, amount: 0.2, }} transition={{duration: 0.8,delay: index * 0.15, ease: "easeOut",}}>
                                <Paper elevation={0} className="skillCard" sx={{height:"100%", bgcolor:"background.paper"}}>
                                    <Box className="categoryHeading">
                                        {category.categoryIcon}
                                        <Typography variant="h5" color="primary.main" className="skillHeading">
                                            {category.category}
                                        </Typography>
                                    </Box>
                                    <Box className="skillChipContainer">
                                        {category.skills.map((skill) => (
                                            <Chip key={skill.name} icon={skill.icon} label={skill.name} color="primary" variant="outlined"
                                            sx={{height: 42, paddingX:1, fontSize: "0.95rem", transition: ".3s", "& .MuiChip-icon": {fontSize: "1.2rem",},
                                            "&:hover": {transform: "translateY(-4px)",boxShadow: "0 10px 20px rgba(99,102,241,.25)",}}}
                                            aria-label={skill.name}/>
                                        ))}
                                    </Box>
                                </Paper>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    )
}

export default memo(Skills)