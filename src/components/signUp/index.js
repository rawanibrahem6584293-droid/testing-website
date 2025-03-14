import './style.css';
import { useForm } from 'react-hook-form';
import { useHistory } from "react-router-dom";
import * as FaIcons from 'react-icons/fa';

const Signup = () => {
    const navigate=useHistory();
    const loginhandle=()=>{
        navigate.push('/login');
    }
    const signuphandle=()=>{
        navigate.push('/signup');
    }

    return (
        <div className='signup-section' >
            <h1 className='sign-up-title'>Career Assessment </h1>
            <h4 className='sign-up-title1'>For Developers </h4>
            <p className='sign-up-title2'>practic coding Prepare for interviews , and get hired</p>

            <div className='sign-up-div'>
                <div className='sign-up-div-buttons'>
                    <button className='sign-up-div-buttons1' onClick={signuphandle}>SignUp</button>
                    <button className='sign-up-div-buttons2'onClick={loginhandle}>Log In</button>
                </div>
                <div className='sign-up-div-person'>
                    <FaIcons.FaUser className='sign-up-div-person2-icon'/>
                    <input className='person-name' placeholder='First & Last name' />

                </div>
                <div className='sign-up-div-person1'>
                    <FaIcons.FaEnvelope className='sign-up-div-person2-icon'/>
                    <input className='person-name' placeholder='Email' />

                </div>
                <div className='sign-up-div-person1'>
                    <FaIcons.FaLock className='sign-up-div-person2-icon'/>
                    <input className='person-name' placeholder='Your Password' />

                </div>
                <div className='privacy-policy'>
                    <input type="checkbox"  className='privacy-policy-check'/>
                    <p className='privacy-policy-check-p'>I agree to your Terms Of Services and Privacy Policy</p>
                </div><br/><br/>
                <button className='create-account'>Create An Account</button>
                <br/><br/>
                <div className='sign-up-div-1'>
                <hr className='sign-up-div-1-hr1'/>
                <p className='sign-up-div-1-p'>or connect with</p>
                <hr className='sign-up-div-1-hr2'/>
                <br/><br/>
                <FaIcons.FaFacebook className='sign-up-div-1-icon'/>
                <FaIcons.FaLinkedin className='sign-up-div-2-icon'/>
                <FaIcons.FaGoogle className='sign-up-div-3-icon'/>
                <FaIcons.FaInstagram className='sign-up-div-3-icon'/>
                

            </div>

            </div>

           

        </div>
    )
}
export default Signup;