import React,{Component } from 'react';
import './style.css';
import * as CiIcons from 'react-icons/ci';
import Landing from '../Admin/CodeEditor/Landing'
import Clock from '../Admin/Clock/index';
import {QuestProg} from './progEmploymentTestNum';
class ProgEmployeeTest extends Component{

    state={
        questNum:0,
    }
 
    
    render(){
        const hideShoe=()=>{
            var x=document.getElementById('bsc');
            var x1=document.getElementById('bsc1');
            if(x.style.display=='block'){
                x.style.display='none';
                
                
            }
            else{
                x.style.display='block';
                x1.style.display='none';
            }
        }
        const hideShoe1=()=>{
            var x=document.getElementById('bsc');
            var x1=document.getElementById('bsc1');
            if(x1.style.display=='block'){
                x1.style.display='none'
            }
            else{
                x1.style.display='block';
                x.style.display='none';
        
            }
        }
        const nextHandle=()=>{
        this.setState({questNum:this.state.questNum +1});
        var btn=document.getElementById(QuestProg[this.state.questNum ].id);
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

        return(
            <div className="prog-test-sec">
                <div className="prog-test-sec-one">
                <Clock className="prog-test-sec-one-div"/>
                    
                    <p className="prog-test-sec-one-p">{QuestProg[this.state.questNum].questType}</p>
                    { QuestProg.map((item, index) => {
                    return(
                        <div className="prog-test-sec-one-div1" key={index} id={item.id}> 
                        {item.questNum  }
                    </div>
                    )
                })
            }  
                
                </div>


                <div className="prog-test-sec-two">
                    <div className="prog-test-sec-two-bar">
                        <p className="prog-test-sec-two-bar-p">{QuestProg[this.state.questNum].questNum} {QuestProg[this.state.questNum].questName}</p>
                        <div className="prog-test-sec-two-bar-buttons">
                            <button className='prev-btn' onClick={prevHandle}><CiIcons.CiCircleChevLeft className='prev-icon' /> Previous</button>
                            <button className='next-btn' onClick={nextHandle}>Next <CiIcons.CiCircleChevRight className='next-icon' /></button>
                        </div>
                    </div>

                    <div className='prog-test-sec-two-quest-test'>
                        <p>{QuestProg[this.state.questNum].questText}</p>
                    </div>

                    <div className="prog-test-sec-two-basic-details">
                        <div className='nnnn'>
                        <p className="prog-test-sec-two-basic-details-p">FunctionDescription</p>
                        <CiIcons.CiCircleChevDown onClick={hideShoe} className="prog-test-sec-two-basic-details-icon" />
                        </div>
                    
                        <br/><br/><br/>
                        <div className="prog-test-sec-two-basic-details-contents" id="bsc">
                            <p className='pppppp'>Complete the Solve in the editor ,It has the following parameter(s) :</p>
                            <table className='prog-test-sec-two-table'>
                                <tr className='prog-test-sec-two-table-tr'>
                                    <td className='prog-test-sec-two-table-td'>Name </td>
                                    <td className='prog-test-sec-two-table-td'>Type</td>
                                    <td className='prog-test-sec-two-table-td'>Descrytion</td>
                                </tr>
                                <tr className='prog-test-sec-two-table-tr'>
                                    <td className='prog-test-sec-two-table-td1'>n </td>
                                    <td className='prog-test-sec-two-table-td1'>INTEGER</td>
                                    <td className='prog-test-sec-two-table-td1'>The Length of string</td>
                                </tr>
                                <tr className='prog-test-sec-two-table-tr'>
                                    <td className='prog-test-sec-two-table-td1'>a </td>
                                    <td className='prog-test-sec-two-table-td1'>INTEGER</td>
                                    <td className='prog-test-sec-two-table-td1'>The cost of operation</td>
                                </tr>
                            </table>

                        </div>
                       
                    </div>

                    <div className="prog-test-sec-two-basic-details">
                        <div className='nnnn'>
                        <p className="prog-test-sec-two-basic-details-p">SampleTestCases</p>
                        <CiIcons.CiCircleChevDown onClick={hideShoe1}  className="prog-test-sec-two-basic-details-icon" />
                        </div>
                         <br/>
                        <div className="prog-test-sec-two-basic-details-contents" id="bsc1">
                        <table className='prog-test-sec-two-table'>
                                <tr className='prog-test-sec-two-table-tr'>
                                    <td className='prog-test-sec-two-table-td'>Input </td>
                                    <td className='prog-test-sec-two-table-td'>Output</td>
                                    <td className='prog-test-sec-two-table-td'>Output Descrytion</td>
                                </tr>
                                <tr className='prog-test-sec-two-table-tr'>
                                    <td className='prog-test-sec-two-table-td1'> <p>5</p>
                                        <p>2</p>
                                        <p>2</p>
                                        <p>01111</p>
                                        <p>10001</p> </td>
                                    <td className='prog-test-sec-two-table-td1'>4</td>
                                    <td className='prog-test-sec-two-table-td1'>Here we do two operations.
                                     the first operation choose the indices 1 and 3 that cost 2.
                                     for the second operation we choose the indices 2 and 4 and the cost 2
                                    </td>
                                </tr>
                                <tr className='prog-test-sec-two-table-tr'>
                                    <td className='prog-test-sec-two-table-td1'>
                                        <p>5</p>
                                        <p>2</p>
                                        <p>6</p>
                                        <p>00001</p>
                                        <p>10000</p>
                                         </td>
                                    <td className='prog-test-sec-two-table-td1'>
                                        <p>6</p>
                                    </td>
                                    <td className='prog-test-sec-two-table-td1'>Here we make only one operation and choose
                                    1 to 5 to change their values.That costs 6
                                    </td>
                                </tr>
                            </table>
                        </div>
                        </div>

                </div>
        
        
        
               <div className="prog-test-sec-three">
                <Landing />
               </div>
            </div>
        )
    }

}
export default ProgEmployeeTest;