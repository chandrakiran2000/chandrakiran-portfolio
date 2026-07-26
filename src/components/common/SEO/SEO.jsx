import { Helmet } from "react-helmet-async";

const SEO = () =>  {
    return(
        <Helmet>
            <title>
                Chandrakiran Ayyappagari | Full Stack Developer
            </title>
            <meta name="description"
            content="Portfolio of Chandrakiran Ayyappagari, Full Stack Developer specializing in React.js, Node.js, Express.js and PostgreSQL."
            />
            <meta name="keywords"
            content="Chandrakiran, React Developer, Full Stack Developer, Node.js, JavaScript, Portfolio"
            />
            <meta name="author" content="Chandrakiran Ayyappagari" />
            <meta property="og:type" content="website" />



            <meta property="og:type" content="website" />
            <meta
            property="og:title"
            content="Chandrakiran Ayyappagari | Full Stack Developer"
            />
            <meta
            property="og:description"
            content="Full Stack Developer specializing in React.js, Node.js, Express.js and PostgreSQL."
            />
            <meta property="og:image" content="/og-image.webp" />
            <meta property="og:url" content="https://your-domain.vercel.app" />




            <meta name="twitter:card" content="summary_large_image" />
            <meta
            name="twitter:title"
            content="Chandrakiran Ayyappagari | Full Stack Developer"
            />
            <meta
            name="twitter:description"
            content="Full Stack Developer Portfolio"
            />
            <meta
            name="twitter:image"
            content="/og-image.webp"
            />


            <meta name="theme-color" content="#6366F1" />
            <link rel="canonical" href="https://your-domain.vercel.app" />

        </Helmet>
    )
}

export default SEO