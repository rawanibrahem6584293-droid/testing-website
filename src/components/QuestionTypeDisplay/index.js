import React, { Fragment } from "react";
import * as CiIcons from 'react-icons/ci';
import * as FaIcons from 'react-icons/fa';
import * as BiIcons from 'react-icons/bi';
export const MultiChoiceFun=()=>{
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
    return(   <Fragment>                 <div className='basic-details-1'>
    <p className="basic-details-p1">Basic Details</p>
        <CiIcons.CiCircleChevDown onClick={hideShoe1}  className="basic-details-icon1" />
        <br /><br />
        <div className="basic-details-contents" id="bsc1">
            <br/>
            <p className="basic-details-contents1-title">Title</p>
            <input placeholder="Sample Question" className="basic-details-contents1-title-inp"/><br/>
            <p className="basic-details-contents1-diff">Difficulty</p>
            <p className="basic-details-contents1-time">Expected Time(in minutes)</p>
            
                <select className="basic-details-contents1-diff-inp">
                    <option>Easy</option>
                    <option>Medium</option> 
                    <option>hard</option>
                </select>
          
            <input placeholder="5" className="basic-details-contents1-time-inp"/>
            <p className="basic-details-contents1-skill">Skills</p>
            <p className="basic-details-contents1-time">Tags</p>
            <input placeholder="select skill" className="basic-details-contents1-diff-inp"/>
            <input placeholder="2-3 years" className="basic-details-contents1-time-inp"/>

        </div>

    </div>
                        
    <br /><br />
    <div className='basic-details-1'>
    <p className="basic-details-p1">QustionDescription</p>
        <CiIcons.CiCircleChevDown onClick={hideShoe2}  className="basic-details-icon1" />
        <br /><br />
        <div className="basic-details-contents" id="bsc2">
        <br/>
        <textarea placeholder="Enter The Question Description Here" className="basic-details-contents2-area"></textarea>
        </div>
            
        </div>
        <br/><br/>
        <div className='basic-details-1'>
    <p className="basic-details-p1">Options</p>
        <CiIcons.CiCircleChevDown onClick={hideShoe3}   className="basic-details-icon1" />
        <br /><br /><br/>
        <div className="basic-details-contents" id="bsc3">
            <input placeholder="Option One" className="basic-details-contents3-option"/>
             <input placeholder="Option Two" className="basic-details-contents3-option"/><br/>
             <input placeholder="Option Three" className="basic-details-contents3-option"/>
             <input placeholder="Option Four" className="basic-details-contents3-option"/>
        <br/>
    
        </div>
            
        </div>
        <br /><br />
    <div className='basic-details-1'>
    <p className="basic-details-p1">AnswerExplaination</p>
        <CiIcons.CiCircleChevDown  onClick={hideShoe4} className="basic-details-icon1" />
        <br /><br />
        <div className="basic-details-contents" id="bsc4">
        <br/>
        <textarea placeholder="Enter The Answer Explaination Here" className="basic-details-contents2-area"></textarea>
        </div>
            
        </div>
        </Fragment>
        
    )
}

//programming code selection
export const ProgrammingFun=()=>{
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
    return(
        <Fragment>
             <div className='basic-details-1'>
    <p className="basic-details-p1">Basic Details</p>
        <CiIcons.CiCircleChevDown onClick={hideShoe1}  className="basic-details-icon1" />
        <br /><br />
        <div className="basic-details-contents" id="bsc1">
            <br/>
            <p className="basic-details-contents1-title">Title</p>
            <input placeholder="Sample Question" className="basic-details-contents1-title-inp"/><br/>
            <p className="basic-details-contents1-diff">Difficulty</p>
            <p className="basic-details-contents1-time">Expected Time(in minutes)</p>
            
                <select className="basic-details-contents1-diff-inp">
                    <option>Easy</option>
                    <option>Medium</option> 
                    <option>hard</option>
                </select>
          
            <input placeholder="5" className="basic-details-contents1-time-inp"/>
            <p className="basic-details-contents1-skill">Skills</p>
            <p className="basic-details-contents1-time">Tags</p>
            <input placeholder="select skill" className="basic-details-contents1-diff-inp"/>
            <input placeholder="2-3 years" className="basic-details-contents1-time-inp"/>

        </div>

    </div>
                        
    <br /><br />
    <div className='basic-details-1'>
    <p className="basic-details-p1">QustionDescription</p>
        <CiIcons.CiCircleChevDown onClick={hideShoe2}  className="basic-details-icon1" />
        <br /><br />
        <div className="basic-details-contents" id="bsc2">
        <br/>
        <textarea placeholder="Enter The Question Description Here" className="basic-details-contents2-area"></textarea>
        </div>
            
        </div>
        <br/><br/>
        <div className='basic-details-1'>
    <p className="basic-details-p1">ProgrammingLanguage</p>
        <CiIcons.CiCircleChevDown onClick={hideShoe3}   className="basic-details-icon1" />
        <br /><br /><br/>
        <div className="basic-details-contents" id="bsc3">    
        <br/>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaCubes className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">C</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaCubes className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">C #</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaCubes className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">C ++ 11</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaCubes className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">C ++ 14</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaGofore className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">Go</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaJava className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">Java 8</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaJs className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">JavaScript</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <BiIcons.BiAnalyse className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">MsSql</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <BiIcons.BiAnalyse className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">MySql</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaNodeJs className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">NodeJs</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaAmilia className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">Perl</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaPhp className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">Php</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaPython className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">Python 2</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaPython className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">Python 3</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <BiIcons.BiAnalyse className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">Ruby</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaRuler className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">Scala</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <BiIcons.BiAnalyse className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">SQlLite</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaSwift className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">Swift</p>
         </div>
         <div className="basic-details-contents-prog1">
            <input type="checkBox" className="basic-details-contents-check"/>
            <FaIcons.FaEnvelopeOpenText className="basic-details-contents-prog-icon"/>
            <p className="basic-details-contents-prog-p">Text</p>
         </div>
         
        </div>
            
        </div>
        <br /><br />
    <div className='basic-details-1'>
    <p className="basic-details-p1">Solution </p>
        <CiIcons.CiCircleChevDown  onClick={hideShoe4} className="basic-details-icon1" />
        <br /><br />
        <div className="basic-details-contents" id="bsc4">
        <br/>
        <textarea placeholder="Enter The code Solution Here" className="basic-details-contents2-area"></textarea>
        </div>
            
        </div>

        </Fragment>
    )
}