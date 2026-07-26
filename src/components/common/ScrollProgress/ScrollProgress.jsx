import { motion, useScroll } from "framer-motion";

import "./ScrollProgress.css"

const ScrollProgress = () => {

    const { scrollYProgress } = useScroll();

    return (

        <motion.div
            style={{ scaleX: scrollYProgress, originX: 0,}}
            className="scrollProgress"
        />

    )

}

export default ScrollProgress;