import { memo, useState } from "react";
import { Alert, Box, Container, Grid, IconButton, Snackbar, Stack, TextField, Typography } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import emailjs from "@emailjs/browser";

import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";

import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

import { motion } from "framer-motion";

import SectionTitle from "../SectionTitle/SectionTitle";
import personalInfo from "../../data/personalInfo";

import "./Contact.css";

const Contact = () => {
    const [formData, setFormData] = useState({
        from_name: "", from_email: "", subject: "", message: "",
    })

    const [loading, setLoading] = useState(false);

    const [snackbar, setSnackbar] = useState({
        open: false, severity: "success", message: "",
    })

    const [errors, setErrors] = useState({
        from_name: "", from_email: "", subject: "", message: "",
    })

    const handleChange = (e) => {
        const {name, value} = e.target

        setFormData((prev) => ({ ...prev, [name] : value }))

        setErrors((prev) => ({ ...prev, [name] : "" }))
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.from_name.trim()) {
            newErrors.from_name = "Full Name is required"
        }

        if (!formData.from_email.trim()){
            newErrors.from_email = "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.from_email)
        ){
            newErrors.from_email = "Enter a valid email";
        }

        if (!formData.subject.trim()) {
            newErrors.subject = "Subject is required";
        }
        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        } else if (formData.message.length < 10) {
            newErrors.message = "Message should be at least 10 characters";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;
        setLoading(true)

        try {

            // 1️⃣ Mail to you
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formData,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            )

            // 2️⃣ Auto reply to visitor
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID,
                formData,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            )

            setSnackbar({
                open: true, severity: "success", message: "Thanks! Your message has been sent successfully. I'll get back to you as soon as possible.",
            })

            setFormData({from_name: "", from_email: "", subject: "", message: "",})
        } catch (error) {
            console.error(error)
            setSnackbar({
                open: true, severity: "error", message: "Oops! Something went wrong. Please try again later.",
            })
        } finally {
            setLoading(false);
        }
    }

    return(
        <Box id="contact" component="section" className="contactSection">
            <Container maxWidth="xl">
                <SectionTitle title="Contact" subTitle="Let's Build Something Amazing Together"/>
                <Grid container spacing={6} alignItems="center">
                    
                    {/* Left */}
                    <Grid size={{xs: 12, md: 5}}>
                        <motion.div initial={{opacity:0, y: 50}} whileInView={{opacity:1, y: 0}} viewport={{ once: true, amount: 0.2, }} transition={{duration: 0.8,delay:  0.15, ease: "easeOut",}}>
                        <Box className="contactInfoCard">

                        <Typography variant="h4" fontWeight={700} sx={{mb: 3}}>
                            Let's Connect
                        </Typography>
                        <Typography color="text.secondary" lineHeight={1.9} sx={{mb: 4}}>
                            I'm actively seeking Full Stack and Frontend Developer opportunities. 
                            Whether you have a project, internship, or full-time role, 
                            I'd be happy to connect and discuss how I can contribute.
                        </Typography>

                        <Box  className="contactDivider" />

                        <Stack spacing={2.5}>
                            {/* <Typography>
                                📧 {personalInfo.email}
                            </Typography>
                            <Typography>
                                📱 {personalInfo.phone}
                            </Typography>
                            <Typography>
                                📍 {personalInfo.location}
                            </Typography> */}

                            <Box className="contactItem">
                                <EmailRoundedIcon color="primary" />
                                <Typography>{personalInfo.email}</Typography>
                            </Box>

                            <Box className="contactItem">
                                <PhoneRoundedIcon color="primary" />
                                <Typography>{personalInfo.phone}</Typography>
                            </Box>

                            <Box className="contactItem">
                                <LocationOnRoundedIcon color="primary" />
                                <Typography>{personalInfo.location}</Typography>
                            </Box>
                        </Stack>

                        <Box className="socialIcons">
                            
                            <IconButton
                            href={`mailto:${personalInfo.email}`}
                            aria-label="Send Email"
                            >
                            <EmailRoundedIcon />
                            </IconButton>

                            <IconButton
                            href={personalInfo.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn Profile"
                            >
                            <LinkedInIcon />
                            </IconButton>

                            <IconButton
                            href={personalInfo.github}
                            target="_blank"
                            aria-label="GitHub Profile"
                            rel="noopener noreferrer"
                            >
                            <GitHubIcon />
                            </IconButton>

                        </Box>

                        </Box>
                        </motion.div>
                    </Grid>

                    {/* Right */}
                    <Grid size={{xs: 12, md: 7}}>
                        <motion.div initial={{opacity:0, y: 50}} whileInView={{opacity:1, y: 0}} viewport={{ once: true, amount: 0.2, }} transition={{duration: 0.8,delay:  0.15, ease: "easeOut",}}>
                        <Box component="form" className="contactForm" onSubmit={handleSubmit}>

                            <TextField  fullWidth label="Full Name" name="from_name" autoComplete="name" value={formData.from_name} onChange={handleChange} error={Boolean(errors.from_name)} helperText={errors.from_name} variant="outlined" 
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "16px", transition: ".3s", "&:hover fieldset": { borderColor: "#6366F1", },
                            "&.Mui-focused fieldset": { borderWidth: 2, borderColor: "#6366F1",}}}}/>

                            <TextField fullWidth label="Email" name="from_email" autoComplete="email" type="email" value={formData.from_email} error={Boolean(errors.from_email)} helperText={errors.from_email} onChange={handleChange} variant="outlined"
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "16px", transition: ".3s", "&:hover fieldset": { borderColor: "#6366F1", },
                            "&.Mui-focused fieldset": { borderWidth: 2, borderColor: "#6366F1",}}}}/>

                            <TextField fullWidth label="Subject"  name="subject" value={formData.subject} onChange={handleChange} error={Boolean(errors.subject)} helperText={errors.subject} variant="outlined" 
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "16px", transition: ".3s", "&:hover fieldset": { borderColor: "#6366F1", },
                            "&.Mui-focused fieldset": { borderWidth: 2, borderColor: "#6366F1",}}}}/>

                            <TextField fullWidth multiline rows={5} label="Message" name="message" value={formData.message} onChange={handleChange} error={Boolean(errors.message)} helperText={errors.message} variant="outlined" 
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "16px", transition: ".3s", "&:hover fieldset": { borderColor: "#6366F1", },
                            "&.Mui-focused fieldset": { borderWidth: 2, borderColor: "#6366F1",}}}}/>

                            <LoadingButton fullWidth type="submit" variant="contained" loading={loading} loadingPosition="start" size="large" 
                            sx={{py:1.6, borderRadius:"14px", transition:"transform .3s, box-shadow .3s", 
                            "&:hover":{transform:"translateY(-4px)", boxShadow:"0 15px 30px rgba(99,102,241,.30)"}}}
                            aria-label="Send Message">
                                Send Message 
                            </LoadingButton>

                        </Box>
                        </motion.div>
                    </Grid>
                      
                </Grid>
            </Container>

            <Snackbar open={snackbar.open} autoHideDuration={4000}  
            onClose={() => setSnackbar({ ...snackbar, open: false,})}
            anchorOrigin={{ vertical: "bottom", horizontal: "right",}}>
                <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar({ ...snackbar, open: false,})} 
                sx={{width: "100%", borderRadius: "12px",}}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    )
}

export default memo(Contact)