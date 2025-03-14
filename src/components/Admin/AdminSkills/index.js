import React from "react";
import './style.css';
import * as IoIcons from 'react-icons/io';
import * as AiIcons from 'react-icons/ai';

const PeopleSkills = () =>
{
    return (
        <div className="people-skills">
            <h4 className="skill-h4">Skills</h4>
            <div className="ps-one">
                <div className="skill-circle">
                    <p className="ps-one-p">Skill Distributaion :</p>
                    <div className="circle-one">
                        <div className="blue"></div>
                        <p className="blue-p">Proficient</p>
                    </div>
                    <div className="circle-two">
                        <div className="red"></div>
                        <p className="blue-p">Intermediate</p>
                    </div>
                    <div className="circle-three">
                        <div className="green"></div>
                        <p className="blue-p">Familier</p>
                    </div>
                </div>

                <div className="skill-search">
                    <input type="text" placeholder="Search Skills" className="skill-search-input" />
                </div>
                <div className="skill-score">

                    <p className="skill-score-title">Skills</p>
                    <IoIcons.IoMdPeople className="skill-icon" />
                    <p className="skill-score-p">Score</p>
                </div>
                <div className="ccc">
                    <div className="score-1">
                        <input type="checkbox" className="skill-score-check" />
                        <p>AI</p>
                        <p className="score-num">85</p>
                        <div className="rektangles">
                            <div className="re-one"></div>
                            <div className="re-two"></div>
                            <div className="re-three"></div>
                        </div>
                    </div>
                    <br/>

                    <div className="score-1">
                        <input type="checkbox" className="skill-score-check" />
                        <p>Python</p>
                        <p className="score-num">74</p>
                        <div className="rektangles">
                            <div className="re-one"></div>
                            <div className="re-two"></div>
                            <div className="re-three"></div>
                        </div>

                    </div>
                    <div className="score-1">
                        <input type="checkbox" className="skill-score-check" />
                        <p>Algorithms</p>
                        <p className="score-num">38</p>
                        <div className="rektangles">
                            <div className="re-one"></div>
                            <div className="re-two"></div>
                            <div className="re-three"></div>
                        </div>

                    </div>
                    <div className="score-1">
                        <input type="checkbox" className="skill-score-check" />
                        <p>Java</p>
                        <p className="score-num">74</p>
                        <div className="rektangles">
                            <div className="re-one"></div>
                            <div className="re-two"></div>
                            <div className="re-three"></div>
                        </div>

                    </div>
                    <div className="score-1">
                        <input type="checkbox" className="skill-score-check" />
                        <p>Flutter</p>
                        <p className="score-num">74</p>
                        <div className="rektangles">
                            <div className="re-one"></div>
                            <div className="re-two"></div>
                            <div className="re-three"></div>
                        </div>

                    </div>

                </div>




            </div>
            <div className="ps-two">
                <div className="cadndidate-search">
                    <input type="text" placeholder="Candidate Search" className="candi-search" />
                </div >
                <div className="classed-name">
                    <p className="candi"> Candidate</p>
                    <p className="top-sk">Top Skills</p>
                    <p className="potential">Potential Skills</p>
                    <p className="lang">Lagging Skills</p>
                </div>
                <div className="persons-skills">
                    <div className="persone-one">
                        <div className="persone-one-mail">
                            <AiIcons.AiFillAndroid className="person-one-icon" />
                            <div className="person-name-mail">
                                <p className="person-name">rawanIbrahem</p>
                                <p className="person-mail">rawan@gmail.com</p>
                            </div>

                        </div>
                        <div className="top-skills">
                            <p>python</p>
                            <p>java</p>
                        </div>
                        <div className="potential-skills">
                            <p>Design Pattern</p>
                            <p>java script</p>
                        </div>
                        <div className="lagging-skills">
                            <p>Design Pattern</p>
                            <p>java script</p>
                        </div>
                    </div>
                    <br />
                    <div className="persone-one">
                        <div className="persone-one-mail">
                            <AiIcons.AiFillAndroid className="person-one-icon" />
                            <div className="person-name-mail">
                                <p className="person-name">rawanIbrahem</p>
                                <p className="person-mail">rawan@gmail.com</p>
                            </div>

                        </div>
                        <div className="top-skills">
                            <p>python</p>
                            <p>java</p>
                        </div>
                        <div className="potential-skills">
                            <p>Design Pattern</p>
                            <p>java script</p>
                        </div>
                        <div className="lagging-skills">
                            <p>Design Pattern</p>
                            <p>java script</p>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}
export default PeopleSkills;