import React from "react";
import * as FaIcons from "react-icons/fa";
import * as AiIcons from "react-icons/ai";
import * as IoIcons from "react-icons/io";
import * as GiIcons from "react-icons/gi";
import * as BiIcons from "react-icons/bi";

export const ADMIN_PERMISSIONS = [
  {
    title: "Welcome",
    path: "/user/home",
    icon: <AiIcons.AiFillHome />,
    cName: "nav-text",
    link: "/user/home",
  },
  {
    title: "All Trainers",
    path: "/user/listtrainers",
    icon: <IoIcons.IoIosPaper />,
    cName: "nav-text",
    link: "/user/listtrainers",
  },
  {
    title: "All Admins",
    path: "/user/listadmins",
    icon: <IoIcons.IoIosPaper />,
    cName: "nav-text",
    link: "/user/listadmins",
  },
  {
    title: "All Candidates",
    path: "/user/listcandidates",
    icon: <BiIcons.BiAlignLeft />,
    cName: "nav-text",
    link: "/user/listcandidates",
  },
  {
    title: "All Question Types",
    path: "/user/allquestiontypes",
    icon: <GiIcons.GiAbstract004 />,
    cName: "nav-text",
    link: "/user/allquestiontypes",
  },
  //IoIcons.IoMdPeople
  {
    title: "All Question Difficulties",
    path: "/user/allquestiondifficulties",
    icon: <IoIcons.IoMdHelpCircle />,
    cName: "nav-text",
    link: "/user/allquestiondifficulties",
  },
  {
    title: "All Skills",
    path: "/user/allskills",
    icon: <AiIcons.AiFillApi />,
    cName: "nav-text",
    link: "/user/allskills",
  },
];

export const TRAINER_PERMISSIONS = [
  {
    title: "Welcome",
    icon: <AiIcons.AiFillHome />,
    path: "/user/home",
	cName: "nav-text",
  },
  {
    title: "All Question Types",
    icon: <AiIcons.AiFillApi />,
    path: "/user/allquestiontypes",
	cName: "nav-text",
  },
  {
    title: "All Questions",
    icon: <AiIcons.AiFillApi />,
    path: "/user/listquestions",
	cName: "nav-text",
  },
  {
    title: "All Tests",
    icon: <AiIcons.AiFillHome />,
    path: "/user/listtests",
	cName: "nav-text",
  },
  {
    title: "New Test",
    icon: <AiIcons.AiFillHome />,
    path: "/user/newtest",
	cName: "nav-text",
  },
  {
    title: "Create Template",
    icon: <AiIcons.AiFillApi />,
    path: "/user/template",
	cName: "nav-text",
  },
  {
    title: "All Templates",
    icon: <AiIcons.AiFillHome />,
    path: "/user/alltemplates",
	cName: "nav-text",
  },
];
