import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import MailRoundedIcon from "@mui/icons-material/MailRounded";

const navLinks = [
  {
    id: 1,
    title: "Home",
    path: "home",
    icon: <HomeRoundedIcon />,
  },
  {
    id: 2,
    title: "About",
    path: "about",
    icon: <PersonRoundedIcon />,
  },
  {
    id: 3,
    title: "Skills",
    path: "skills",
    icon: <BoltRoundedIcon />,
  },
  {
    id: 4,
    title: "Projects",
    path: "projects",
    icon: <DashboardRoundedIcon />,
  },
  {
    id: 5,
    title: "Experience",
    path: "experience",
    icon: <WorkRoundedIcon />,
  },
  
  {
    id: 6,
    title: "Education",
    path: "education",
    icon: <SchoolRoundedIcon />,
  },
  {
    id: 7,
    title: "Contact",
    path: "contact",
    icon: <MailRoundedIcon />,
  },
];

export default navLinks;