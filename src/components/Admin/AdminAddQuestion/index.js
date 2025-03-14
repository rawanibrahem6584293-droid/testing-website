import React,{useRef,Fragment,useState} from "react";
import './style.css';
import * as FaIcons from 'react-icons/fa';
import * as CiIcons from 'react-icons/ci';
import * as BsIcons from 'react-icons/bs';
import * as HiIcons from 'react-icons/hi';
import {  useHistory } from "react-router-dom";
import about1 from'../../../images/customers.png';
import question from '../../../images/Add-Security-Questions-to-WordPress-768x402-removebg-preview.png';


const AdminAddQuestion=()=>{
    const navigate=useHistory(); 
    const AddQuestion =()=>{
        navigate.push('/adminaddquestion')
      }  
      const siteQuestion=()=>{
        navigate.push('/adminquestion')
      }
      const addQuestion=()=>{
        navigate.push('/admincreatequestion')
      }
    return(
        <div className="AdminQuestion-section">
             <h4>Questions</h4>
            <div className="emotion-section">
                <hr />
                
                <div className="emotion-div">
                <h3> Who We Are</h3>
                <p >Team members cooperate to achieve the company's goals quickly a timely manner and with high efficiency..</p>
                    <FaIcons.FaAngry className="emtion-icon" />
                    <FaIcons.FaSadCry className="emtion-icon" />
                    <FaIcons.FaSmile className="emtion-icon" />
                    <FaIcons.FaSadTear className="emtion-icon" />
                    <FaIcons.FaHeart className="emtion-icon" />

                </div>
                <div className="image">
                    <img src={about1} className="img" />
                </div>
                <hr />
            </div>
<br/><br/>


<button className="quest-btn" onClick={addQuestion}>
    <CiIcons.CiBoxes className="quest-butn-icon"/>Create question</button>
<br/>
            <div className="question-section">
                <div className="question-section-one">
                    <div className="question-skill-search">
                        <input placeholder="search-for-skill" className="question-search-input" />
                    </div>
                    <div className="select-div-one">
                        <div className="programming">

                        </div>


                    </div>

                </div>
            </div>


            <div className="question-section-two">
            <div className="tabs-bar">
                        <div className="tabs-bar-btn">
                            <button className="tabs-bar-btn1" onClick={siteQuestion}>Our Site Questions</button>
                            <button className="tabs-bar-btn2" onClick={AddQuestion}>My Questions</button>
                        </div>
                        <br />
                        <br />
                        <div className="quest-image">
                    <img src={question} className="img" />
                </div>
           
            <br/>
            <div className="question-text-one">
                                <p className="question-title">Longest Capital Substring</p>
                                <p className="question-type">Proramming</p><br /><br />
                                <HiIcons.HiAnnotation className="type-icon" />
                                <p className="question-type1">Type :</p><span className="question-type-name"> programming</span>

                                <div className="type-diff">
                                    <BsIcons.BsFillBarChartFill className="type-diff-icon" />
                                    <p className="type-diff-p">Medium</p>
                                    <p className="question-time">10 min</p>
                                </div>
                                <br />
                                <div className="question-details">
                                    <h3>Question Gist</h3>
                                    <FaIcons.FaRocket className="gist-icon" />
                                    <br /><br />
                                    <p className="gist-p">This question tests the candidate's ability in string manipulation, combinatorics
                                        , and modular arithmetic, with a focus on designing
                                        efficient algorithms to determine the number of initial good strings.</p>
                                </div>

                            </div> </div>

            </div>




            <div className="question-section-three">
                    <div className="preview-bar">
                        <p >Preview</p>
                        <button className="edit-quest">Edit Question</button>
                    </div>
                    <p className="pppp">click on the project to display the Preview</p>
                    <hr className="prev-hr"/>
            </div>


        </div>
    )
}
export default AdminAddQuestion;