import React from "react";
import './style.css';
import * as FaIcon from 'react-icons/fa';
const TestTemplate = () =>
{
  return (
    <div className="Test-template">
      <div className="Test-template-test">
        <h3 className="Test-template-test-h3">Test Template</h3>
        <p className="Test-template-test-p">use our ready-made test templates designed and vetted by experts .make your test live in minutes .</p>
      </div>

      <div className="Test-template-one">
        <div className="template-search">
          <FaIcon.FaSearch className="template-search-icon" />
          <input placeholder="search template" className="template-search-input" />
        </div>
        <div className="template-option"> Free Templates</div>
        <div className="template-option"> All Templates</div>
        <div className="template-option"> Community </div>
        <div className="template-option"> Others </div>
        <div className="template-option"> Fullstack Developer</div>
        <div className="template-option"> Frontend Developer</div>
        <div className="template-option"> It tool</div>
        <div className="template-option"> Data science & Ml</div>
        <div className="template-option"> BackEnd Developer</div>
        <div className="template-option"> Cloud & Devops</div>
        <div className="template-option"> Soft ware Engineer</div>
        <div className="template-option"> QA Engineer</div>
        <div className="template-option"> Product Development</div>


      </div>


      <div className="Test-template-two">
        <div className="Test-template-two-container">
          <div className="test-template-two-div">
            <p className="test-template-two-div-p">Application Security Engineer</p>
            <div className="test-template-two-div-icons">
            <FaIcon.FaCheck className="test-template-two-div-icon" />
            <p className="test-template-two-div-p1"> 10 questions</p>
            <FaIcon.FaClock className="test-template-two-div-icon-1" />
            <p className="test-template-two-div-p1"> 30 mins</p>
            </div>
           
          </div><br />
          <p className="test-template-two-div-assessing">Assessing <FaIcon.FaTag className="test-template-two-div-assessing-icon" /></p>
          <p className="test-template-two-div-question">Question types <FaIcon.FaRobot className="test-template-two-div-question-icon" /></p>
          <div className="test-template-two-div-fundemental-hands">
            <p className="test-template-two-div-fundemental">Fundemental</p>
            <p className="test-template-two-div-fundemental">Hands-on</p>
          </div>
          <p className="test-template-two-div-multi">Multiple Choice</p>
          <br /><br /><br />

          <p className="test-template-two-div-skill">Skills Covered <FaIcon.FaTags className="test-template-two-div-skill-icon" /></p>
          <p className="test-template-two-app" >Application Security</p>

        </div>
        <div className="Test-template-two-container-1">
          <div className="test-template-two-div">
            <p className="test-template-two-div-p">General Aptitude (Basic)</p>
            
            <div className="test-template-two-div-icons">
            <FaIcon.FaCheck className="test-template-two-div-icon" />
            <p className="test-template-two-div-p1"> 10 questions</p>
            <FaIcon.FaClock className="test-template-two-div-icon-1" />
            <p className="test-template-two-div-p1"> 30 mins</p>
            </div>
          </div><br />
          <p className="test-template-two-div-assessing">Assessing <FaIcon.FaTag className="test-template-two-div-assessing-icon" /></p>
          <p className="test-template-two-div-question">Question types <FaIcon.FaRobot className="test-template-two-div-question-icon" /></p>
          <div className="test-template-two-div-fundemental-hands">
            <p className="test-template-two-div-fundemental">Fundemental</p>
            <p className="test-template-two-div-fundemental">Hands-on</p>
          </div>
          <p className="test-template-two-div-multi">Multiple Choice</p>
          <br /><br /><br />

          <p className="test-template-two-div-skill">Skills Covered <FaIcon.FaTags className="test-template-two-div-skill-icon" /></p>
          <p className="test-template-two-app" >Quantity Aptitude</p>

        </div>
      </div>
    </div>
  )
}
export default TestTemplate;


