import { memo } from "react";
import { Box, Typography } from "@mui/material";

import "./SectionTitle.css"

const SectionTitle = ({title, subTitle}) => {
    return(
        <Box className="sectionTitle">
            <Typography className="sectionHeading">
                {title}
            </Typography>

            <Typography variant="h3" className="sectionSubHeading">
                {subTitle}
            </Typography>
        </Box>
    )
}

export default memo(SectionTitle)