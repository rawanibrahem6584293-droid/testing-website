import React, { Component } from "react";
import './style.css';
import * as FaIcons from 'react-icons/fa';
import * as GrIcons from 'react-icons/gr';
import TestImage from '../../../images/Presenter-scaled.jpg';
//images/Presenter-scaled.jpg';
import TextArea from "antd/lib/input/TextArea";

class CreateTestByJobDescription extends Component
{
  submitHandle=()=>{
        
  }

  render()
  {
    return (
      <div className="create-test-section">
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


          <div className="create-test-sections">
            <div className="create-test-sections-1">
              <div className="create-test-sections-1-div">
                <p className="test-description"> Enter The Test Description :</p>
                <TextArea placeholder="Test Description" className="text-area-test" />
                <p className="test-description"> Enter your Questions Number :</p>
                <input placeholder="Questions Number" className="quest-num-test" />
                <button className="test-submit" onClick={this.submitHandle}>Submit</button>
              </div>
</div>
            <div className="create-test-sections-2">
              <img src={TestImage} className="create-test-img" />
            </div>


          </div>
        </div>
        )
}
}



        export default CreateTestByJobDescription;
