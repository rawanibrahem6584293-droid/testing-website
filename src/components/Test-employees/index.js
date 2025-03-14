import React, { Component } from "react";
import * as GoIcons from 'react-icons/go';
import * as CiIcons from 'react-icons/ci';
import './style.css';
import Clock from '../Admin/Clock/index';
import {QuestProg} from '../ProgEmployeeTest/progEmploymentTestNum'
class Testemployees extends Component {
    constructor(props) {
        super(props)
    }
    state = {
        questNum:0,
    }
    
    render() {
        const nextHandle=()=>{
            this.setState({questNum:this.state.questNum +1});
            var btn=document.getElementById(QuestProg[this.state.questNum].id);
            var btn1=document.getElementById(QuestProg[this.state.questNum +1].id)
            btn.style.backgroundColor='blue';
            btn1.style.color='white';
            btn1.style.backgroundColor='green';
            
            }
            const prevHandle=()=>{
                this.setState({questNum:this.state.questNum -1});
                var btn=document.getElementById(QuestProg[this.state.questNum -1].id);
                var btn1=document.getElementById(QuestProg[this.state.questNum].id);
                btn.style.backgroundColor='green';
                btn.style.border='1px solid green';
                btn1.style.backgroundColor='blue';
                btn1.style.color='white';
    
               
            }
        return (
            <div className="test-section">
                <div className="test-section-one">
                <Clock className="test-section-one-div"/>
                <p className="test-section-one-p">{QuestProg[this.state.questNum].questType}</p>
                 
                { QuestProg.map((item, index) => {
                    return(
                        <div className="prog-test-sec-one-div1" key={index} id={item.id}> 
                        {item.questNum  }
                    </div>
                    )
                })
            }  
                    
                </div>

                <div className="test-section-two">
                    <div className="test-section-two-bar">
                        <p className="test-section-two-bar-p">{QuestProg[this.state.questNum].questNum} {QuestProg[this.state.questNum].questName}</p>
                        <div className="test-section-two-bar-buttons">
                            <button className='prev-btn' onClick={prevHandle}><CiIcons.CiCircleChevLeft className='prev-icon' /> Previous</button>
                            <button className='next-btn' onClick={nextHandle}>Next <CiIcons.CiCircleChevRight className='next-icon' /></button>
                        </div>
                    </div>
                    <div className='test-section-two-quest-test'>
                        <p>{QuestProg[this.state.questNum].questText}</p>
                    </div>
                    <div className="Answer-options">
                        <h3 className="Answer-options-h3"><GoIcons.GoBeaker className="Answer-options-icon"/>Answer Options</h3>
                        <hr className="hrrrrr"/><br/><br/>
                        <p className="Answer-options-p">Select any one option</p>
                        <button className="clear-answer">Clear Answer</button>
                        <br/><br/>
                        <div className="Answer-options-div">
                            <input type="radio" className="Answer-options-radio"/>
                            <p>red</p>
                        </div>
                        <div className="Answer-options-div">
                            <input type="radio"  className="Answer-options-radio"/>
                            <p>bue</p>
                        </div>
                        <div className="Answer-options-div">
                            <input type="radio"  className="Answer-options-radio"/>
                            <p>yellow</p>
                        </div>
                        <div className="Answer-options-div">
                            <input type="radio"  className="Answer-options-radio"/>
                            <p>green</p>
                        </div>
                        <button className="save-answer">Answer saved</button>

                    </div>
                </div>
            
            </div>
        )

    }
}
export default Testemployees;