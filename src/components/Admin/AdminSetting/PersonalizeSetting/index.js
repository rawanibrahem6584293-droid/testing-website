import React from "react";
import './style.css';
import {  useHistory } from "react-router-dom";
const PersonalizeSetting =()=>{
  const navigate=useHistory(); 
  const GeneralPage =()=>{
      navigate.push('/adminsetting')
    }  
  const OrgPage=()=>{
      navigate.push('/orgsetting');
  }
  const GroupsPage=()=>{
      navigate.push('/groupsetting');
  }
  const PersonalizePage=()=>{
      navigate.push('/personalizesetting');
  }
  const AdvancedPage=()=>{
      navigate.push('/advacedsetting');
  }
  const PreferancePage=()=>{
      navigate.push('/preferencesetting');
  }
  const CandidatePage=()=>{
      navigate.push('/candidatesetting');
  }
  const AboutPage=()=>{
      navigate.push('/aboutsetting');
  }
  const IntegrationPage=()=>{
      navigate.push('/integrationsetting');
  }
  const NotificationsgPage=()=>{
      navigate.push('/notisetting');
  }
  const SubscripationsgPage=()=>{
      navigate.push('/subscribsetting');
  }
  const InvoicesPage=()=>{
      navigate.push('/invoicesetting');
  }
    return(
        <div className="personalize-setting">
           <div className="admin-setting-one">
           <button onClick={GeneralPage} className="setting-option" > General </button><br/>
             <button className="setting-option" onClick={OrgPage}> Org Members</button><br/>
             <button className="setting-option" onClick={GroupsPage}> Groups </button><br/>
             <button className="setting-option" onClick={PersonalizePage}> Personalize </button><br/>
             <button className="setting-option" onClick={AdvancedPage}> Advanced Access</button><br/>
             <button className="setting-option" onClick={PreferancePage}> Preferance</button><br/>
             <button className="setting-option" onClick={CandidatePage}> Candidate Report</button><br/>
             <button className="setting-option" onClick={AboutPage}> About</button><br/>
             <button className="setting-option" onClick={IntegrationPage}> Integration</button><br/>
             <button className="setting-option" onClick={NotificationsgPage}> Notifications</button><br/>
             <hr className="setting-option-hr"/>
             <button className="setting-option" onClick={SubscripationsgPage}> Subscripation and credits</button><br/>
             <button className="setting-option" onClick={InvoicesPage}> invoices</button>

            </div>

            
        </div>
    )
}
export default PersonalizeSetting;