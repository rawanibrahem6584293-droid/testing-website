import React from "react";
import './style.css';
import {  Col } from "react-bootstrap";
const ProjectCard=({title,Description,imgUrl})=>{
    return(
        <Col sm={6} md={4}>
            <div className="proj-imgbx">
                <img src={imgUrl} className="imgfr" />
                <div className="proj-txtx">
                    <h4>{title}</h4>
                    <span>{Description}</span>

                </div>

            </div>
        </Col>
    )

}
export default ProjectCard;