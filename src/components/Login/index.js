import React from "react";
import './style.css';
import { Form, Input, Icon, Button } from "antd";
import { connect } from "react-redux";
import { login, logout } from'../../actions/loginAction';
import auth from "../../services/AuthServices";
import Alert from "../../common/alert";
import { useHistory } from "react-router-dom";
import { Redirect } from "react-router-dom";
import * as FaIcons from 'react-icons/fa';
import axios from 'axios';
class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoggedIn: false,
    };
  }
 state={
    username:'',
    password:'',
 } 

handlelogin=()=>{
    const navigate=useHistory();
     navigate.push('/login');
 }
handlesignup=()=>{
    const navigate=useHistory();
     navigate.push('/signup');
 }

  
 loginhandle=(e)=>{
  const navigate=useHistory();
  e.preventDefault();
  const username= this.state.username;
   const password=this.state.password;
  axios.post('http://127.0.0.1:8001/api/v1/auth/login',{
username,password
  }).then((response)=>{
    console.log(response);
}).catch((error)=>{
    console.log(error,'error');
    if(error.response.status === 401){
        alert('Invalid credentails');
    }
})
 }
  render() {
    const { getFieldDecorator } = this.props.form;

    return (
        <div className='signup-section' >
        <h1 className='sign-up-title'>Career Assessment</h1>
        <h4 className='sign-up-title1'>For Developers </h4>
        <p className='sign-up-title2'>practice coding Prepare for interviews , and get hired</p>

        <div className='sign-up-div'>
            <div className='sign-up-div-buttons'>
                <button className='sign-up-div-buttons11' onClick={this.handlesignup}>SignUp</button>
                <button className='sign-up-div-buttons22'onClick={this.handlelogin}>Log In</button>
            </div>
			<Form onSubmit={this.loginhandle}>
			<Form.Item hasFeedback>
            <div className='sign-up-div-person'>
			<FaIcons.FaUser className='sign-up-div-person2-icon'/>
{getFieldDecorator("email", {
                        rules: [
                          {
                            type: "email",
                            message: "The input is not valid E-mail!",
                          },
                          {
                            required: true,
                            message: "Please input your E-mail!",
                          },
                        ],
                      })(			
			    
                <Input className='person-name' placeholder='First & Last name' value={this.state.username} onChange={(e)=>{this.setState({username:e.target.value})}}/>
)}
            </div>
                  </Form.Item>
                  <Form.Item hasFeedback>			
            <div className='sign-up-div-person1'>

                <FaIcons.FaLock className='sign-up-div-person2-icon'/>
                      {getFieldDecorator("password", {
                        rules: [
                          {
                            required: true,
                            message: "Please input your Password!",
                          },
                        ],
                      })(				
                <input className='person-name' placeholder='Your Password' type="password" value={this.state.password} onChange={(e)=>{this.setState({password:e.target.value})}}/>
				)}
            </div>
			</Form.Item>
			 <Form.Item>
            <div className='privacy-policy'>
                <input type="checkbox"  className='privacy-policy-check'/>
                <p className='privacy-policy-check-p'>Remember Me</p>
            </div><br/><br/>
            <Button                       type="primary"
                      htmlType="submit" className='create-account1'>Log In</Button>

                  </Form.Item>
				  </Form>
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
}


const LoginForm = Form.create({ name: "login" })(Login);

const mapStateToProps = (state) => ({
  user: state.user,
});

export default connect(mapStateToProps, {
  login,
  logout,
})(LoginForm);