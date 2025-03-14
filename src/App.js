//import logo from './logo.svg';
import './App.css';
import "react-multi-carousel/lib/styles.css";
import React,{Component ,Suspense} from 'react';
import {BrowserRouter ,Route ,Routes} from 'react-router-dom';
import axios from 'axios';
import Image from './images/sand-clock-vector-illustration-cartoon-2H0HN2K-removebg-preview.png'
import { Provider } from "react-redux";
import store from './store';
import 'bootstrap/dist/css/bootstrap.min.css';

import Navigation from './components/navigation';
import Home from './components/Home';
import MoreInfo from './components/MoreInfo';
import AdminTest from './components/Admin/AdminTest';
import AdminQuestion from './components/Admin/AdminQuestion';
import AdminCreateQuestion from './components/Admin/AdminCreateQuestion';
import AdminAddQuestion from './components/Admin/AdminAddQuestion';
import PeopleSkills from './components/Admin/AdminSkills';
import Login from './components/Login';
import Signup from './components/signUp';
import FirstSignUp from './components/FirstSignUp';
import TestTemplate from './components/Admin/TestTemplate';
import AdminReports from './components/Admin/AdminReports';
import AdminSetting from './components/Admin/AdminSetting';
import OrgSetting from './components/Admin/AdminSetting/OrgSetting';
import GropsSetting from './components/Admin/AdminSetting/GropsSetting';
import PersonalizeSetting from './components/Admin/AdminSetting/PersonalizeSetting';
import AdvancedSetting from './components/Admin/AdminSetting/AdvancedSetting';
import PreferanceSetting from './components/Admin/AdminSetting/PreferenceSetting';
import CandidateSetting from './components/Admin/AdminSetting/CandidateSetting';
import AboutSetting from './components/Admin/AdminSetting/AboutSetting';
import IntegrationSetting from './components/Admin/AdminSetting/IntegrationSetting';
import NotificationSetting from './components/Admin/AdminSetting/NotificationSetting';
import SubscripationSetting from './components/Admin/AdminSetting/SubscribtionsSetting';
import InvoiceSetting from './components/Admin/AdminSetting/InvoiceSetting';

import CreateTestByJobDescription from './components/Admin/CreateTestByJobDescription';
import TestCheck from './components/TestCheck';
import Testemployees from './components/Test-employees';
import ProgEmployeeTest from './components/ProgEmployeeTest';
import ProgrammingQuestion from './components/Admin/ProgrammingQuestion';
import Allscills from './components/Allskills';
import Employment from './components/Employment';



class App extends Component {
  state={
    candiparticipate:[],
    candidate:[],
  }
  componentDidMount = () =>{
    axios.get('http://localhost:8001/api/v1/candidates/candidatesparticipate/?test_in=1').then(res=>{this.setState({candiparticipate:res.data.results})
  console.log(this.state.candiparticipate);
  });
  axios.get('http://localhost:8001/api/v1/candidates/candidates/').then(res=>{this.setState({candidate:res.data.results})
  console.log(this.state.candidate);
  });
   }
  render(){
    return (
      <Provider store={store}>
      <BrowserRouter>
        
        <div>

        <Navigation />
        <Route path='/' exact><Home/></Route>
        <Route path='/moreinfo' exact ><MoreInfo/></Route>
        <Route path='/admintest' exact><AdminTest /></Route>
        <Route path='/adminquestion' exact ><AdminQuestion /></Route>
        <Route path='/admincreatequestion'exact ><AdminCreateQuestion /></Route>
        <Route path='/adminaddquestion'exact ><AdminAddQuestion /></Route>
        <Route path='/peopleskill' exact ><PeopleSkills/></Route>
        <Route path='/login' exact ><Login /></Route>
        <Route path='/signup' exac><Signup /></Route>
        <Route path='/firstsignup' exact ><FirstSignUp /></Route>
        <Route path='/testtemplate' exact ><TestTemplate/></Route>
        <Route path='/adminreports' exact ><AdminReports candidate={this.state.candidate}/></Route>
        <Route path='/adminsetting' exact ><AdminSetting/></Route>
        <Route path='/orgsetting' exact ><OrgSetting/></Route>
        <Route path='/groupsetting' exact ><GropsSetting/></Route>
        <Route path='/personalizesetting' exact ><PersonalizeSetting/></Route>
        <Route path='/advacedsetting' exact ><AdvancedSetting/></Route>
        <Route path='/preferencesetting' exact ><PreferanceSetting/></Route>
        <Route path='/candidatesetting' exact ><CandidateSetting/></Route>
        <Route path='/aboutsetting' exact ><AboutSetting/></Route>
        <Route path='/integrationsetting' exact ><IntegrationSetting/></Route>
        <Route path='/notisetting' exact ><NotificationSetting/></Route>
        <Route path='/subscribsetting' exact ><SubscripationSetting/></Route>
        <Route path='/invoicesetting' exact ><InvoiceSetting/></Route>

        <Route path='/createtestbyjobdescription' exact ><CreateTestByJobDescription/></Route>
        <Route path='/testcheck'exact ><TestCheck/></Route>
        <Route path='/test' exact ><Testemployees  Image={Image}/></Route>
        <Route path='/progTest'exact ><ProgEmployeeTest /></Route>
        <Route path='/programmingquestion'exact ><ProgrammingQuestion /></Route>
        <Route path='/allskills' exact ><Allscills /></Route>
        <Route path='/employment' exact ><Employment /></Route>
         
     
        </div>
        
 </BrowserRouter>
 </Provider>
   
      );
  }

}

export default App;
