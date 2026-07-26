import chandraSilks from "../assets/projects/chandra-silks.webp"

import hrms from "./../assets/projects/hrms.webp"

const projectsData = [
  {
    id: 1,
    title: "Chandra Silks",

    image: chandraSilks,

    description:
      "Developed a complete Full Stack E-Commerce platform with separate User and Admin portals, JWT authentication, role-based authorization, Cloudinary integration and PostgreSQL database.",

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "Cloudinary",
      "Material UI",
    ],

    github: "https://github.com/chandrakiran2000/chandra-silks-frontend",

    live: "https://chandrasilks.vercel.app",
  },

  {
    id: 2,

    title: "HRMS",

    image: hrms,

    description:
      "Contributed to the development of a Human Resource Management System (HRMS) during my internship at Huewine Technologies. Built responsive user interfaces using React.js, TypeScript and Ant Design, integrating reusable components and REST APIs.",

    technologies: [
      "React.js",
      "TypeScript",
      "Ant Design",
    ],

    github: null,

    live: null,
  },

];

export default projectsData;