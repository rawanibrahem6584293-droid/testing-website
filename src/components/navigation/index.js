import React  ,{Component, useState,useEffect, Fragment} from "react";
import { Link , useHistory } from "react-router-dom";
import './style.css';
//import logoimage from '../../images/web-logo.png';
import * as FaIcons from "react-icons/fa";
import * as AiIcons from "react-icons/ai";
import { AdminSidebarData,UserSidebarData } from '../SliderBarData';
import { IconContext } from "react-icons";
import logiImg from '../../images/careerAsses.png';



const Navigation =()=>{
 const navigate=useHistory(); 
  const handleClick =()=>{
    navigate.push('/')
  } 
  const handleLogin=()=>{
    navigate.push('/login');
  }
  const andleSignup=()=>{
    navigate.push('/signup');
  }
  const [sidebar, setSidebar] = useState(false);
  const showSidebar = () => setSidebar(!sidebar);
  const [SidebarData,setSidebarData]=useState(AdminSidebarData);
  const [user,setUser]=useState('Admin');
useEffect(()=>{
    //fetech user task from db
  if(user==='Admin'){
    setSidebarData(AdminSidebarData);
  }
  else{
    setSidebarData(UserSidebarData);
  }
})

     
        return(
          <>
            <IconContext.Provider className="nav-bar-icon" value={{ color: "green" }} >
              <div className="navbar">
                <Link to="#" className="menu-bars">
                  <FaIcons.FaBars onClick={showSidebar} />
                </Link>
                <div className="nav-logo">

                 <img src={logiImg} className="logoimg" alt="notfound"/>
                </div>
              </div>
              <nav className={sidebar ? "nav-menu active" : "nav-menu"}>
                <ul className="nav-menu-items" onClick={showSidebar}>
                  <li className="navbar-toggle">
                    <Link to="#" className="menu-bars">
                      <AiIcons.AiOutlineClose />
                    </Link>
                  </li>
                  {SidebarData.map((item, index) => {
                    return (
                      <li key={index} className={item.cName}>
                        <Link to={item.path}>
                          {item.icon}
                          <span>{item.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

            </IconContext.Provider>


          </>


        )
    
}
export default Navigation;