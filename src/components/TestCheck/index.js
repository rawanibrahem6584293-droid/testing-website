import React,{Component } from 'react';
import './style.css';
import * as FaIcons from 'react-icons/fa';
import { useHistory } from "react-router-dom";

class TestCheck extends Component{
    
    state={
        questNums:3,
        questName:"Equal Strings",  
        questTime:20,
    }

    
    testClick=()=>{
        const navigate=useHistory();
        navigate.push('/test');
    }
    render(){

        return(
            <div className='check-test-section'>
                <p className='check-test-section-name'>{this.state.questName}</p>
                <div className='check-test-time'><p className='check-test-section-time'><FaIcons.FaClock className='check-test-section-time-icon'/>{this.state.questTime}</p></div>
               <p className='check-test-section-time'><FaIcons.FaQuestion className='check-test-section-time-icon'/>{this.state.questNums}</p>
                 <div className="check-test-sec-one">
                    <p className='befor-begain'>Befor We Begain</p>
                    <div className='begain-div'>
                        <FaIcons.FaCheckCircle className='begain-icon'/>
                            <h5 className='begain-h5'>System  Check</h5>
                    </div>
                    <div className='begain-div'>
                        <FaIcons.FaCheckCircle className='begain-icon'/>
                            <h5 className='begain-h5'>Personal Information</h5>
                    </div>
                    <div className='begain-div'>
                        <FaIcons.FaCheckCircle className='begain-icon'/>
                            <h5 className='begain-h5'>General Instruction </h5>
                    </div>
                 </div>
                 <div className="check-test-sec-two">
                    <p className='befor-start'>Thing to keep in mind befor you get started</p>
                    <hr className='befor-start-hr'/>
                    <div className='befor-start-div'>
                        <FaIcons.FaCheck className='befor-start-icon'/>
                        <FaIcons.FaUserCircle className='befor-start-icon-1'/>
                        <p className='befor-start-p'>Single Face visible at all time</p>
                    </div>
                    <div className='befor-start-div'>
                        <FaIcons.FaCheck className='befor-start-icon'/>
                        <FaIcons.FaClock className='befor-start-icon-1'/>
                        <p className='befor-start-p'>Set aside time to complete the challenge</p>
                    </div>
                    <div className='befor-start-div'>
                        <FaIcons.FaCheck className='befor-start-icon'/>
                        <FaIcons.FaIntercom className='befor-start-icon-1'/>
                        <p className='befor-start-p'>Stable internet connection</p>
                    </div>

                    <div className='alertt'>
                        <FaIcons.FaDesktop className='alertt-icon'/>
                        <p className='alertt-p'> if you face accedently close your browser or tab befor comleting 
                        your challenge
                        ,please check your browser history to recover your started seassion
                        </p>
                    </div>
                    <div className='expect'>
                        <p className='expect-p'>Question you can expect :</p>
                        <p className='expect-p1'>Programming</p>
                    </div>
                    <div className='chhhhhhhhh'>
                        <input type="checkbox" className='checcccck'/>
                        <p className='checccc-p'>Agree to our Privacy policy and term and conditions</p>
                        <button className='tessssst' onClick={this.testClick}>Start Test</button>
                    </div>
                 </div>
                 <div className="check-test-sec-three">
                    <p className='step-p'>In this step :</p>
                    <div className='step-div'>
                    <FaIcons.FaCheck className='befor-start-icon'/>
                    <p className='befor-start-p1'>read the Instruction carefully</p>
                    </div>
                    <div className='step-div'>
                    <FaIcons.FaCheck className='befor-start-icon'/>
                    <p className='befor-start-p1'>remember the steps to resume the challenge if closed accedently
                    or in the event of power/ device outage.
                    </p>
                    </div>
                    <div className='step-div'>
                    <FaIcons.FaCheck className='befor-start-icon'/>
                    <p className='befor-start-p1'>remember to visit <a href='www.google.com'>  our site  </a>
                    and raise aticket in case you face any issue inside the challenge
                    </p>
                    </div>
                    <div className='help-step'>
                        <h5 className='helpp-need'>Need help ?</h5>
                        <p className='help-gray'>check out the below guide  to help fix the issue (if any):</p>
                        <p className='help-blue'>How to resume my challenge if closed accedently</p>
                        <p className='help-blue'>how to seek help from our site support during alive  Remember the steps to resume the challenge
                             </p>
                    </div>
                 </div>
            </div>
        )
    }
}
export default TestCheck;