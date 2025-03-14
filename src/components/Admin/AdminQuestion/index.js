import React, { useRef, Fragment, useState } from "react";
import './style.css';
import { ProgrammingData, allTabs, MultipleChoiceData, DataBaseData, DataScienceData, DevOps, ProjectsData, MachinLearning, MultipleCorrect, SubjectiveData, WorkSampleData, VideoQuestionsdata } from '../QuestionsType';
import * as FaIcons from 'react-icons/fa';
import * as CiIcons from 'react-icons/ci';
import * as BsIcons from 'react-icons/bs';
import * as HiIcons from 'react-icons/hi'
import { Button } from "react-bootstrap";
import about1 from '../../../images/customers.png';
import {  useHistory } from "react-router-dom";

const AdminQuestion = () =>
{
    const [checkData, setCheckData] = useState(MultipleChoiceData);
    const selectItemHandeler = (e) =>
    {
        const itemSelect = e.target.value;
        if (itemSelect === 'Programming')
        {
            setCheckData(ProgrammingData);
        }
        if (itemSelect === 'DataBase')
        {
            setCheckData(DataBaseData);
        }
        if (itemSelect === 'DataScience')
        {
            setCheckData(DataScienceData);
        }
        if (itemSelect === 'DevOps')
        {
            setCheckData(DevOps);
        }
        if (itemSelect === 'Projects')
        {
            setCheckData(ProjectsData);
        }
        if (itemSelect === 'MachinLearning')
        {
            setCheckData(MachinLearning);
        }
        if (itemSelect === 'MultipleChoice')
        {
            setCheckData(MultipleChoiceData);
        }
        if (itemSelect === 'MultipleCorrect')
        {
            setCheckData(MultipleCorrect);
        }
        if (itemSelect === 'Subjective(Manualy Scored)')
        {
            setCheckData(SubjectiveData);
        }
        if (itemSelect === 'Work Sample')
        {
            setCheckData(WorkSampleData);
        }
        if (itemSelect === 'Video Questions')
        {
            setCheckData(VideoQuestionsdata);
        }
    }
    const navigate=useHistory(); 
    const createTestHandle=()=>{
        navigate.push('/admincreatequestion');
    }
    const AddQuestion =()=>{
        navigate.push('/adminaddquestion')
      }  
      const siteQuestion=()=>{
        navigate.push('/adminquestion')
      }
    /*
    <div className="image">
                <img src={about1} className="img" />
            </div>

            .image{
    width:50%;
   margin-top:60px;
   margin-bottom: 20px;
   margin-left: 20px;
   opacity: 0.8 ; 
   float: left;
 
}
.img{
    box-shadow: 10px 10px 10px rgba(46, 45, 46, 0.5);
}
            */
    return (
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
            <br /><br />
            <button className="quest-btn" onClick={createTestHandle}><CiIcons.CiBoxes className="quest-butn-icon" />Create question</button>
            <br />
            <div className="question-section">

                <div className="question-section-one">
                    <div className="question-skill-search">
                        <input placeholder="search-for-skill" className="question-search-input" />
                    </div>
                    <div className="select-div-one">
                        <div className="programming">
                            {checkData.map((item, index) =>
                            {
                                return (
                                    <Fragment className="programming-one" key={index}>
                                        <input type="checkbox" className="select-one-check" />
                                        {item.icon}
                                        <p className="select-one-p">{item.title}</p>
                                        <br />
                                    </Fragment>
                                )
                            })}
                        </div>


                    </div>

                </div>
                <div className="question-section-two">
                    <div className="tabs-bar">
                        <p className="diff">Difficulty :</p> <select className="tabs-bar-select">
                            <option>Hard</option>
                            <option>Medium</option>
                            <option>Simple</option>
                        </select>
                        <div className="tabs-bar-btn">
                            <button className="tabs-bar-btn1" onClick={siteQuestion}>Our Site Questions</button>
                            <button className="tabs-bar-btn2"onClick={AddQuestion}>My Questions</button>
                        </div>
                        <br />
                        <br />

                        <div className="All-tabs-bar">
                            <p> your field :</p>
                            {allTabs.map((item, index) =>
                            {
                                return (
                                    <Fragment key={Math.random * 10} className="all-tabs-div">
                                        <button className="tabs-item" value={item.title} onClick={selectItemHandeler}>{item.icon}{item.title}</button>
                                    </Fragment>
                                )
                            })}

                        </div>


                        <div className="question-nums">
                            <p className="question-num-p1">Go to next question</p>
                            <p className="question-num-p2">1</p><CiIcons.CiCircleChevRight className="questions-num-icon" />

                        </div>
                        <br />


                        <div className="All-question-text">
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
                                <br /><br />
                                <div className="question-details">
                                    <h3>Question Gist</h3>
                                    <FaIcons.FaRocket className="gist-icon" />
                                    <br /><br />
                                    <p className="gist-p">This question tests the candidate's ability in string manipulation, combinatorics
                                        , and modular arithmetic, with a focus on designing
                                        efficient algorithms to determine the number of initial good strings.

                                    </p>
                                </div>

                            </div><br />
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
                                <br /><br />
                                <div className="question-details">
                                    <h3>Question Gist</h3>
                                    <FaIcons.FaRocket className="gist-icon" />
                                    <br /><br />
                                    <p className="gist-p">This question tests the candidate's ability in string manipulation, combinatorics
                                        , and modular arithmetic, with a focus on designing
                                        efficient algorithms to determine the number of initial good strings.</p>
                                </div>

                            </div>

                        </div>

                    </div>
                </div>






                <div className="question-section-three">
                    <div className="preview-bar">
                        <p>Preview</p>
                    </div>
                    <div className="preview-text">
                        <p className="preview-title">Longest Capital Substring</p>
                        <HiIcons.HiAnnotation className="type-icon" />
                        <p className="question-type1">Type :</p><span className="question-type-name"> programming</span>
                        <div className="skill-preview">
                            <FaIcons.FaReceipt className="type-icon" />
                            <p className="question-type1">Skill :</p><span className="preview-type-name"> programming</span>

                        </div>
                        <br /><br />
                        <div className="preview-text-details">
                            <p>
                                Bob had a string S of length N which consists of letters from A to B (both included). Q operations need to be performed on this string.
                            </p>
                            <p>It is given that in the ith operation the capitalization of characters from L[i] to R[i] will be flipped. This means that upon being flipped 'x' becomes 'X' and 'X' becomes 'x', if it was present in the range [ L[i] , R[i] ].
                            </p>
                            <p>
                                After performing all the operations Bob finds the length of the longest substring of the string that contains only capital letters. If this length is equal to REQ, he calls the initial string S a good string.
                            </p>
                            <p>
                                Given a value of N, you need to find the total number of possible initial good strings. Since the answer can be very large return the answer modulo 10^9+7.

                            </p>
                            <p>
                                Notes:
                                It is guaranteed that L[i] less orequal R[i] for all values of i.
                                Letters in the initial string may or may not be capitalized.
                            </p>

                        </div>


                    </div>
                </div>

            </div>
        </div>
    )

}
export default AdminQuestion;