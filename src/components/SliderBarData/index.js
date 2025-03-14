import React from "react";
import * as FaIcons from  'react-icons/fa';
import * as AiIcons from 'react-icons/ai';
import * as IoIcons from 'react-icons/io';
import * as GiIcons from 'react-icons/gi';
import * as BiIcons from 'react-icons/bi';
import * as CiIcons from 'react-icons/ci';
import * as GrIcons from 'react-icons/gr';


export const AdminSidebarData = [
    {
      title: "Home",
      path: "/",
      icon: <AiIcons.AiFillHome />,
      cName: "nav-text",
    },
    {
      title: "Test",
      path: "/admintest",
      icon: <IoIcons.IoIosPaper />,
      cName: "nav-text",
    },
    {
      title:"Questions",
      path:"/adminquestion",
      icon:<CiIcons.CiBullhorn/>,
      cName:"nav-text",
    },
   
    //IoIcons.IoMdPeople
   
    {
      title: "Skills",
      path: "/peopleskill",
      icon: <AiIcons.AiFillApi />,
      cName: "nav-text",

    },

    {
      title: "SignUp",
      path: "/firstsignup",
      icon: <FaIcons.FaUser />,
      cName: "nav-text",
    },
    {
      title: "template",
      path: "/testtemplate",
      icon: <IoIcons.IoMdHelpCircle />,
      cName: "nav-text",
    },
    {
      title: "Setting",
      path: "/adminsetting",
      icon: <GrIcons.GrActions/>,
      cName: "nav-text",
    }

  ];
  export const UserSidebarData=[
    {
      title: "Prepare",
      path: "/prepar",
      icon: <IoIcons.IoIosPaper />,
      cName: "nav-text",
    },
    {
      title: "Preferance",
      path: "/jobpref",
      icon: <BiIcons.BiAlignLeft/>,
      cName: "nav-text",
    },
    {
      title: "Features",
      path: "/employment",
      icon: <GiIcons.GiAbstract004 />,
      cName: "nav-text",
    },
    {
      title: "Skills",
      path: "/allskills",
      icon: <GiIcons.GiAbstract004 />,
      cName: "nav-text",
    },
    {
      title: "MoreInfor",
      path: "/moreinfo",
      icon: <IoIcons.IoMdHelpCircle />,
      cName: "nav-text",
    },
    {
      title: "Why Our site",
      path: "/whysite",
      icon: <IoIcons.IoMdHelpCircle />,
      cName: "nav-text",
    },


  ];
