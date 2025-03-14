import React, { Component } from "react";
import './style.css';
import * as FaIcons from 'react-icons/fa';
import * as GrIcons from 'react-icons/gr';
const AdminReports = (props) =>
{
    const candidate = props.candidate;
    const candidates = candidate.map((item) =>
    {
        return (
            <div className="report-body-line-two">
                <input type="checkbox" className="report-body-line-one-check" />
                <div className="report-body-line-two-one">
                    <p >{item.name}</p>
                    <p >{item.email}</p>
                </div>
                <div className="report-body-line-two-two">
                    <p>Finished</p>
                </div>
                <div className="report-body-line-two-three">
                    <p>Jul 17,2023</p>
                </div>
                <div className="report-body-line-two-four">
                    <p>0 %</p>
                </div>
                <div className="report-body-line-two-five">
                    <p className="poorrrr">Poor</p>
                </div>
            </div>
        )

    })
    return (
        <div className="admin-reports-sections">
            <div className="create-test-bar">
                <div className="create-test-bar-title">
                    <FaIcons.FaArrowLeft className="create-test-bar-icon" />
                    <p className="back-to1">Back To All Tests </p>
                </div>


                <p className="test-name1">Tests/testName</p>


                <div className="see-preview-div">
                    <FaIcons.FaEye className="see-preview-icon" />
                    <p className="see-preview">See Preview</p>
                    <button className="invite-canidate-button"><FaIcons.FaUser className="invite-candidate-icon" />  Invite Candidate</button>

                </div>

            </div>

            <div className="create-test-bar-1">


                <div className="create-test-bar-1-candidate">
                    <FaIcons.FaUserFriends className="test-candidates-icon" />
                    <button className="test-bar-p1">Candidate</button >


                    <FaIcons.FaQuestion className="test-setting-icons" />
                    <button className="test-bar-p">Questions</button >


                    <GrIcons.GrActions className="test-setting-icons" />
                    <button className="test-bar-p">Setting</button >
                </div>


                <p className="last-update1">Last updated a few seconds ago</p>
                <p className="feedback-candi">Candidate Feedback</p>
            </div>

            <div className="report-body">
                <div className="report-body-one">
                    <div className="report-body-line-one">
                        <button className="report-body-line-one-btn">
                            <GrIcons.GrAdd className="report-body-line-one-btn-icon" />
                            <p className="report-body-line-one-btn-p"> Filters</p>
                        </button>


                        <div className="report-body-line-one-div">
                            <p className="report-body-line-one-div-p">Candidate email</p>
                            <FaIcons.FaSearch className="report-body-line-one-div-icon" />

                        </div>

                    </div>
                    <div className="report-body-line-two">
                        <input type="checkbox" className="report-body-line-one-check" />
                        <div className="report-body-line-two-one">
                            <p >Candidate</p>
                        </div>
                        <div className="report-body-line-two-two">
                            <p>Status</p>
                        </div>
                        <div className="report-body-line-two-three">
                            <p>Start Time</p>
                        </div>
                        <div className="report-body-line-two-four">
                            <p>Percenate</p>
                        </div>
                        <div className="report-body-line-two-five">
                            <p>Performance</p>
                        </div>
                    </div>

                    {candidates}


                </div>



                <div className="report-body-two">
                    <div className="report-body-two-one">
                        <FaIcons.FaDownload className="report-body-two-icon" />
                        <p className="report-body-two-p">Download Complete Report</p>
                    </div>

                    <div className="report-body-two-two">
                        <div className="report-body-two-two-invite">
                            <p>Invite</p>
                            <p>0</p>
                        </div>
                        <div className="report-body-two-two-invite">
                            <p>Completed</p>
                            <p>1</p>
                        </div>
                        <div className="report-body-two-two-invite">
                            <p>Participation</p>
                            <p>100 %</p>
                        </div>

                    </div>

                    <div className="report-body-two-three">
                        <p className="report-body-two-three-p">Test Performance</p>
                        <div className="report-body-two-three-div"></div>

                        <div className="report-body-two-three-div-one-circle">  </div>
                        <p className="report-body-two-three-div-one-poor">Poor </p>
                        <p className="report-body-two-three-div-one-poor-1">100 % </p>

                        <div className="report-body-two-three-div-two-circle">  </div>
                        <p className="report-body-two-three-div-one-poor">Average </p>
                        <p className="report-body-two-three-div-one-poor-1">0 % </p><br /><br /><br />


                        <div className="report-body-two-three-div-three-circle">  </div>
                        <p className="report-body-two-three-div-one-poor">Good </p>
                        <p className="report-body-two-three-div-one-poor-1">0 % </p>


                        <div className="report-body-two-three-div-four-circle">  </div>
                        <p className="report-body-two-three-div-one-poor">Excelent </p>
                        <p className="report-body-two-three-div-one-poor-1">0 % </p>
                    </div>
                    <div className="report-body-two-four">
                        <p className="report-body-two-three-p">Real Time Test Candidate</p>
                        <p className="report-body-two-three-p1"> 0</p>
                        <p className="report-body-two-three-p2">Live</p>
                    </div>
                </div>
            </div>

        </div>


    )
}


export default AdminReports;