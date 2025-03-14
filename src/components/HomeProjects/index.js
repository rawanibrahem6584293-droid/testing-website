import React from "react";
import './style.css';
import ProjectCard from '../ProjectCard';
import { Container, Row , Col ,Tab,Nav } from "react-bootstrap";
import projimg1 from '../../images/futuristic-robot-artificial-intelligence-huminoid-ai-programming-coding_31965-48962.jpg';
import projimg2 from'../../images/1000_F_114022796_GjSfpl6QBVDV0kM1mR3Z2fIACHai2vM8.jpg';
import projimg3 from'../../images/msg-intellisense.png';
import projimg4 from '../../images/MATLAB-A-Programming-Language-Every-Tech-aspirant-Wants-to-Learn.jpg';
import projimg5 from '../../images/codemagic-blog-header-Flutter-flame.png';
import projimg6 from '../../images/1_ApgZUAinNP5cvcPyfrs84g.png'
const HomeProjects =()=>{
    const projects=[
        {
            title:"AI Test Coding",
            Description:"Design & Development",
            imgUrl:projimg1
        },
        {
            title:"Algorithms Testing",
            Description:"Design & Development",
            imgUrl:projimg2
        },
        {
            title:"C++ Test Coding",
            Description:"Design & Development",
            imgUrl:projimg3
        },
        {
            title:"Matlab code testing",
            Description:"Design & Development",
            imgUrl:projimg4
        },
        {
            title:"Flutter Code Testing",
            Description:"Design & Development",
            imgUrl:projimg5
        },
        {
            title:"Neural Net Testing",
            Description:"Design & Development",
            imgUrl:projimg6
        },
    ]
    return(
        <section className="home-projects" id="home-projects">
            <Container className="proj-con">
                <Row>
                    <Col>
                    <h2>Projects</h2>
                    <p className="ppoo">We Are Here To serve you 
                        if you have any skill or tallent we can help you and exchange Business, where
                        you can select any type of skills you have and start with it
                    </p>
                    <Tab.Container id="projects-tabs" defaultActiveKey="first">
                        <Nav variant="pills" className="nav-pills nb-5 justify-contient align-items-center" id="pills-tab">
                            <Nav.Item className="nav-item">
                                <Nav.Link eventKey="first" className="nav-link1">Writing Code Test</Nav.Link>
                            </Nav.Item>
                            <Nav.Item className="nav-item">
                                <Nav.Link eventKey="second"className="nav-link1">Solving Code Problems </Nav.Link>
                            </Nav.Item>
                            <Nav.Item className="nav-item">
                                <Nav.Link eventKey="third"className="nav-link1">Select Suituable Work</Nav.Link>
                            </Nav.Item >

                        </Nav>
                        <Tab.Content className="uuuuuuu">
                            <Tab.Pane eventKey="first" id="projects-tabs-tab-first" className="pan-one">
                                <Row >
                                    {
                                        projects.map((project,index)=>{
                                            return(
                                              <ProjectCard
                                              key={index}
                                              {...project}
                                             
                                              /> 
                                            )

                                        })

                                     }
                                </Row>

                            </Tab.Pane>
                            <Tab.Pane eventKey="second" id="projects-tabs-tab-second" className="pan-two">
                                <h3 className="projects-tabs-tab-second-h3">Solving Code Problems :</h3>
                                <h5 className="projects-tabs-tab-second-h5"> we display many of problems which faced us or any employee  and your task is helping us to 
                                    find error and fixed it and you can give us any advise can help to progrees our  projects
                                </h5>
                            </Tab.Pane>
                            <Tab.Pane eventKey="third" id="projects-tabs-tab-third" className="pan-three">
                            <h3 className="projects-tabs-tab-second-h3">Select Suituable Work :</h3>
                                <h5 className="projects-tabs-tab-second-h5"> we display many of problems which faced us or any employee  and your task is helping us to 
                                    find error and fixed it and you can give us any advise can help to progrees our  projects
                                </h5>
                            </Tab.Pane>
                        </Tab.Content>
                    </Tab.Container>
                    </Col>
                </Row>
            </Container>

        </section>
    )
}
export default HomeProjects;
