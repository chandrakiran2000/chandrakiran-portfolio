import { memo } from "react";
import { Box, Container, Grid, Paper, Typography } from "@mui/material";

import { motion } from "framer-motion";

import SectionTitle from "../SectionTitle/SectionTitle";
import educationData from "../../data/educationData";

import "./Education.css";

const Education = () => {
    return(
        <Box id="education" component="section" className="educationSection">
            <Container maxWidth="xl">
                <SectionTitle title="Education" subTitle="Academic Journey"/>
                <Grid container spacing={4}>
                    {educationData.map((item, index) => (
                        <Grid key={item.id} size={{xs: 12,}}>
                            <motion.div initial={{opacity:0, x: -40}} whileInView={{opacity:1, x: 0}} viewport={{ once: true, amount: 0.2, }} transition={{duration: 0.8,delay: index * 0.15, ease: "easeOut",}}>
                                <Paper elevation={0} className="educationCard">
                                    <Typography fontSize="3.2rem" component="div" aria-hidden="true">
                                            {item.icon}
                                    </Typography>
                                    <Box>
                                        <Typography variant="h5" color="primary" fontWeight={700} lineHeight={1.3}>
                                            {item.degree}
                                        </Typography>

                                        <Typography color="text.primary" fontWeight={600} mt={1}>
                                            {item.college}
                                        </Typography>

                                        <Typography  sx={{color: "text.secondary",}} mt={1}>
                                            {item.duration}
                                        </Typography>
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

export default memo(Education)