import { Box, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { motion, AnimatePresence } from "framer-motion";

import "./Loader.css"

const Loader = ({loading}) => {
    const theme = useTheme();
    return(
        <AnimatePresence>
            {loading && (
                <motion.div className="loaderContainer" initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(6px)", }} transition={{ duration: 0.8 }}>

                    <motion.img src="/favicon.webp" alt="Logo" className="loaderLogo"
                    initial={{ scale: 0.8, opacity: 0 }} animate={{scale: [0.8, 1.05, 1], opacity: 1,}}
                    transition={{duration: 0.8, }} />

                    <Typography variant="h4" fontWeight={700} mt={3} color="text.primary">
                        Chandrakiran
                    </Typography>

                    <Typography color="text.secondary" mt={1} color="text.secondary">
                        Full Stack Developer
                    </Typography>

                    <Typography color="primary" mt={4} className="loadingText">
                        Loading Portfolio...
                    </Typography>

                    <div className="loaderDots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default Loader