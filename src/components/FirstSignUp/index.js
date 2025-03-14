import React from "react";
import './style.css';
import { useHistory } from "react-router-dom";
import * as FaIcons from 'react-icons/fa';
import * as CiIcons from 'react-icons/ci';
const FirstSignUp=()=>{
    const navigate=useHistory();
    const signupHandler=()=>{
    navigate.push('/signup');
    }
return(
    <div className="first-signup">
        <h2 className="first-signup-title"> How do you want to use Our Site ?</h2>
        <p className="first-signup-title2">we'll personalize your setup experience accordingly</p>
        <div className="first-signup-div1">
            <FaIcons.FaSearch className="first-signup-div1-icon"/>
            <div className="first-signup-div11">
            <h3 className="first-signup-div1-title">I'm Here to hire teach talent </h3>
            <p className="first-signup-div1-title2">Evaluate teach skills at scale</p>
            </div>


        </div>
        <div  className="first-signup-div2">
            <CiIcons.CiCircleChevRight  className="first-signup-div1-icon"/>
            <div className="first-signup-div11">
            <h3 className="first-signup-div1-title">I'm Here to practic and prepare</h3>
            <p className="first-signup-div1-title2">solve problems and learn new skilss</p>
            </div>

        </div>
        <button className="first-signup-btn" onClick={signupHandler}>create account</button>
        </div>
)
}
export default FirstSignUp;