import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaGitAlt, FaGithub, FaLaptopCode, FaServer, FaDatabase, FaTools, } from "react-icons/fa";
import { SiTypescript, SiMui, SiExpress, SiPostgresql, SiMysql, SiSqlite, SiCloudinary, SiRender, SiVercel, } from "react-icons/si"
import { VscVscode } from "react-icons/vsc";


const skillsData = [
  {
    category: "Frontend",
    categoryIcon: <FaLaptopCode />,
    skills: [
      {name : "HTML5", icon: <FaHtml5 /> },
      {name : "CSS3", icon: <FaCss3Alt /> },
      {name : "JavaScript", icon: <FaJs /> },
      {name : "TypeScript", icon: <SiTypescript /> },
      {name : "React.js", icon: <FaReact /> },
      {name : "Material UI", icon: <SiMui /> },
    ],
  },
  {
    category: "Backend",
    categoryIcon: <FaServer />,
    skills: [
      {name : "Node.js", icon: <FaNodeJs /> },
      {name : "Express.js", icon: <SiExpress /> },
      {name : "Python", icon: <FaPython /> },
    ],
  },
  {
    category: "Database",
    categoryIcon: <FaDatabase />,
    skills: [
      {name : "PostgreSQL", icon: <SiPostgresql /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "SQLite", icon: <SiSqlite /> },
      // {name : "SQL", icon: null },
    ],
  },
  {
    category: "Tools",
    categoryIcon: <FaTools />,
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "VS Code", icon: <VscVscode  /> },
      { name: "Cloudinary", icon: <SiCloudinary /> },
      { name: "Render", icon: <SiRender /> },
      { name: "Vercel", icon: <SiVercel /> },
    ],
  },
];

export default skillsData;