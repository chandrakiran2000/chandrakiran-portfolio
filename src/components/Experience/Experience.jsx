import { memo } from "react";
import { Box, Container, Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";

import SectionTitle from "../SectionTitle/SectionTitle";
import experienceData from "../../data/experienceData";

import "./Experience.css";

const Experience = () => {
    return(
        <Box id="experience" component="section" className="experienceSection">
            <Container maxWidth="xl">
                <SectionTitle title="Experience" subTitle="My Professional Journey"/>
                {experienceData.map((item, index) => (
                    <motion.div key={item.id} initial={{opacity:0, y: 50}} whileInView={{opacity:1, y: 0}} viewport={{ once: true, amount: 0.2, }} transition={{duration: 0.8,delay: index * 0.15, ease: "easeOut",}}>
                        <Paper elevation={0} className="experienceCard">
                            <Box sx={{ mb:2 }}>
                                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color:"text.primary" }}>
                                    {item.company}
                                </Typography>
                                <Typography variant="h6" color="primary" sx={{mt: 1}} fontWeight={600}>
                                    {item.role}
                                </Typography>
                            </Box>

                            <Box sx={{display: "flex", flexWrap: "wrap", flexDirection: {xs: "column", md: "row"}, gap: 2, mb: 3}}>
                            <Typography variant="body2" color="text.secondary">
                                📅 {item.duration}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                📍 {item.location}
                            </Typography>
                            </Box>
                            <Box className="experienceList">
                                {item.points.map((point) => (
                                    <Box key={point} sx={{display: "flex", alignItems: "flex-start", gap: 1.5, mb: 2}}>
                                        <Typography color="primary.main" fontWeight={700}>✔</Typography>
                                        <Typography color="text.secondary" lineHeight={1.8}>
                                            {point}
                                        </Typography>
                                    </Box> 
                                ))}
                            </Box>
                        </Paper>
                    </motion.div>
                ))}
            </Container>
        </Box>
    )
}

export default memo(Experience) 