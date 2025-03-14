import React,{useEffect ,useState} from "react";
import "./style.css";
import HomeSkills from "../HomeSkills";
import HomeProjects from "../HomeProjects";
import {  useHistory } from "react-router-dom";
import "react-multi-carousel/lib/styles.css";
import { Container, Row , Col } from "react-bootstrap";
import { ArrowRightCircle } from "react-bootstrap-icons";
import headerImage from'../../images/57062420-removebg-preview.png'
//import headerImage from '../../images/hard-working-programmer.jpg';
import socialsIcons from '../../images/social-icons.png';
import con1 from '../../images/3939316.png';
import qual from '../../images/1000_F_520327305_Kb2dvDydIikpccbPhChQBLocyxY7dwVH-removebg-preview.png';
import indi from '../../images/images__1_-removebg-preview.png';

const Home = () => {
  const navigate=useHistory();
  const infoClick =()=>{
    navigate.push('/moreinfo')
  }

  return (
    <div className="home-section">
    <section className="banner" id="home">
      <Container>
        <Row className="align-item-center">
          <Col xs={12} md={6} xl={7}>
            <span className="tagLine">Welcome To Our Site</span>
            <h1>{'Hi We Are Employment Test Site '}</h1>
            <p>we are here to help and serve you if you have any skills we can exchange business</p>
            <button onClick={infoClick}>More Information<ArrowRightCircle size={25} /></button>
          </Col>
          <Col xs={12} md={6} xl={5} >
            <img src={headerImage} alt="header image"/>

          </Col>

        </Row>
      </Container>
      
    </section>
    <section className="social-icons">
      <Row>
        <Col xs={12} md={6} xl={7}>
          <img src={socialsIcons} alt="social-icons-img" className="social-icons-img"/>
        </Col>
        <Col xs={12} md={6} xl={5}>
          <div className="con-one">
            <img src={con1} alt="not found" className="con-img"/>
            <h4 className="con-title">100% Confidential</h4>
            <p className="con-body">A small river named Duden flow by their place and supplies it with the necessary</p>
          </div>
          <div className="con-one">
            <img src={qual} alt="not found" className="qual-img"/>
            <h4 className="qual-title">Qualified Team</h4>
            <p className="qual-body">A small river named Duden flow by their place and supplies it with the necessary regellatia.</p>
          </div>
          <div className="con-one">
            <img src={indi} alt="not found" className="indi-img"/>
            <h4 className="qual-title">Individual Approach</h4>
            <p className="qual-body">A small river named Duden flow by their place and supplies it with the necessary regellatia.</p>
          </div>
        </Col>
      </Row>

    </section>
    
    <HomeProjects />
   
    </div>
    
  );
};

export default Home;
