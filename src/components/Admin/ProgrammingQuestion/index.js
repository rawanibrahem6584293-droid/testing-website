import React,{useState} from "react";
//import './style.css';
import { MultiChoiceFun,ProgrammingFun } from "../../QuestionTypeDisplay";
import * as GrIcons from 'react-icons/gr';
import * as CiIcons from 'react-icons/ci';
import * as GiIcons from 'react-icons/gi';
import * as GoIcons from 'react-icons/go' ;
import * as HiIcons from 'react-icons/hi';
import * as FaIcons from 'react-icons/fa';
import * as BiIcons from 'react-icons/bi';
import * as CgIcons from 'react-icons/cg';
import WriteQuestion from '../../../images/adeolu-eletu-unRkg2jH1j0-unsplash.jpg';
import {  useHistory} from "react-router-dom";
const ProgrammingQuestion=()=>{
    const navigate=useHistory(); 
const selecttype=(e)=>{
    const selecttype=e.target.value;
    if(selecttype==='programming'){
        navigate('/programmingquestion');
    }
    else{
        navigate('/admincreatequestion')
    }
}
const hideShoe=()=>{
    var x=document.getElementById('bsc');
    var x1=document.getElementById('bsc1');
    var x2=document.getElementById('bsc2');
    if(x.style.display=='block'){
        x.style.display='none';
        
    }
    else{
        x.style.display='block';
        x1.style.display='none';
        x2.style.display='none';

    }
}
const hideShoe1=()=>{
    var x=document.getElementById('bsc');
    var x1=document.getElementById('bsc1');
    var x2=document.getElementById('bsc2');
    if(x1.style.display=='block'){
        x1.style.display='none'
    }
    else{
        x1.style.display='block';
        x.style.display='none';
        x2.style.display='none';

    }
} 
const hideShoe2=()=>{
    var x=document.getElementById('bsc');
    var x1=document.getElementById('bsc1');
    var x2=document.getElementById('bsc2');
    if(x2.style.display=='block'){
        x2.style.display='none'
    }
    else{
        x2.style.display='block';
        x.style.display='none';
        x1.style.display='none';

    }
}
const hideShoe3=()=>{
    var x=document.getElementById('bsc');
    var x1=document.getElementById('bsc1');
    var x2=document.getElementById('bsc2');
    var x3=document.getElementById('bsc3');
    if(x3.style.display=='block'){
        x3.style.display='none';
    }
    else{
        x3.style.display='block';
        x.style.display='none';
        x1.style.display='none';
        x2.style.display='none';

    }
}
const hideShoe4=()=>{
    var x=document.getElementById('bsc');
    var x1=document.getElementById('bsc1');
    var x2=document.getElementById('bsc2');
    var x3=document.getElementById('bsc3');
    var x4=document.getElementById('bsc4');
    if(x4.style.display=='block'){
        x4.style.display='none';
    }
    else{
        x4.style.display='block';
        x.style.display='none';
        x1.style.display='none';
        x2.style.display='none';
        x3.style.display='none';

    }
}  

const selectQuestType=()=>{
    
 
    
}
    return(
        <div className="createquest-section">
            <h4>Question</h4>
            <div className="createquest-section-one">
                <button className="createquest-section-btn">Save & Create New</button><br/><br/>
                <div className="createquest-section-one-1">
                    
                    <div className="basic-details">

                        <p className="basic-details-p">Question Type</p>
                        <CiIcons.CiCircleChevDown onClick={hideShoe} className="basic-details-icon" />
                        <br /><br />
                        <div className="basic-details-contents" id="bsc">
                            <div className="basic-details-contents-one"  >

                                <GiIcons.GiAbstract003 className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="programming">Programming</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <HiIcons.HiArchive className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="DataBase">DataBase</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <GoIcons.GoBook className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="DataScience">DataScience</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <FaIcons.FaAudible className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="DevOps">DevOps</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <GoIcons.GoBeaker className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="projects">Projects</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <GiIcons.GiAbstract009 className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="MachinLearn">MachinLearn</button>
                            </div>


                            <div className="basic-details-contents-one">

                                <CiIcons.CiCircleCheck className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="MultiChoice">MultiChoice</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <CiIcons.CiCircleCheck className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="MultiChoice">MultiChoice</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <CiIcons.CiCircleCheck className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="MultiChoice">MultiChoice</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <CiIcons.CiCircleCheck className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="MultiChoice">MultiChoice</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <CiIcons.CiBookmarkCheck className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="MultipleCorrect">MultiCorrect</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <BiIcons.BiAlignLeft className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="Subjective">Subjective</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <CgIcons.CgAlbum className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="WorkSample">WorkSample</button>
                            </div>
                            <div className="basic-details-contents-one">

                                <CiIcons.CiCamera className="basic-details-contents-one-icon" />
                                <button className="basic-details-contents-one-p"onClick={selectQuestType} value="VideoQuest">VideoQuest</button>
                            </div>

                        </div>
                    </div> <br /><br />
                    <ProgrammingFun />

                    
                    

                </div>
            

            </div>
            <div className="createquest-section-two" >
                <img src={WriteQuestion} alt="notFound" className="createquest-img"/>
            </div>
           
           
        </div>
    )
}
export default ProgrammingQuestion;