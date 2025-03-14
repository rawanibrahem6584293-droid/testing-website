import React from "react";
import './style.css';
import {  useHistory } from "react-router-dom";
import * as FaIcons from 'react-icons/fa';
import * as  GrIcons from'react-icons/gr';
const GroupsSetting =()=>{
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
        <div className="group-setting-section">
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
            <div className="Test-template-two">
            <div className="organaiz-name11">
                    <div className="organaiz-name-div">
                        <p className="organaiz-name-name">Team</p>
                        <p className="organaiz-name-set">Manage new and exiting teams</p>
                    </div>
                   <button className="create-team-setting">Create Team <GrIcons.GrAdd className="create-team-setting-icons"/></button>


                </div>
                <div className="Default-group">
              <h3 className="default-group-h3">Default Group</h3>
              <p className="test-num-p">2 Tests</p>
              <p className="default-group-colabor">No collaborator</p>
            </div>
                
            </div>

        </div>
    )
}
export default GroupsSetting;