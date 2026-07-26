import { useEffect, useState, lazy, Suspense } from "react";

import { Box } from "@mui/material";

import Loader from "./components/Loader/Loader";
import SEO from "./components/common/SEO/SEO";

const Navbar = lazy(() => import ("./components/Navbar/Navbar"));
const Hero = lazy(() => import ("./components/Hero/Hero"));
const About = lazy(() => import ("./components/About/About"));
const Skills = lazy(() => import ("./components/Skills/Skills"));
const Experience = lazy(() => import ("./components/Experience/Experience"));
const Projects = lazy(() => import ("./components/Projects/Projects"));
const Education = lazy(() => import ("./components/Education/Education"));
const Contact = lazy(() => import ("./components/Contact/Contact"));
const Footer = lazy(() => import ("./components/Footer/Footer"));



const ScrollProgress = lazy(() => import ("./components/common/ScrollProgress/ScrollProgress"));


const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading ? (<Loader loading={loading} />) : (
        <Suspense fallback={null}>
          <Box
            component="main"
            sx={{
              minHeight: "100vh",
              overflowX: "hidden",
            }}
          > 
          
            <SEO />

            <ScrollProgress/>

            <Navbar />

            <Hero />

            <About />

            <Skills />

            <Projects />

            <Experience />

            <Education />

            <Contact />

            <Footer />

            {/* <video width="800" controls>
              <source  type="video/mp4">
                Your browser does not support the video tag.
                </source>
            </video> */}

          </Box>
        </Suspense>)
        }
      {/* </motion.div> */}
    </>
  );
}

export default App;
