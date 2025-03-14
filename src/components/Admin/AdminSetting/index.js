import React from "react";
import './style.css';
import {  useHistory } from "react-router-dom";

const AdminSetting=()=>{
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
        <div className="admin-setting">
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
                <div className="organaiz-description">
                    Organization Description 
                </div>
                <div className="organaiz-name">
                    <div className="organaiz-name-div">
                        <p className="organaiz-name-name">Organization Name</p>
                        <p className="organaiz-name-set">set display name for your organaization</p>
                    </div>
                    <div className="organaiz-name-ebridge"> ebridge-sy</div>

                </div>
                <div className="organaiz-name">
                    <div className="organaiz-name-div">
                        <p className="organaiz-name-name">Hide Organization Name</p>
                        <p className="organaiz-name-set">set to ON to hide organaization Name</p>
                    </div>
                    <div className="organaiz-name-ebridge"> 
                    <input type="radio" className="organaiz-name-ebridge-radio"/>
                    <p>OFF</p>
                    </div>

                </div>
                <div className="defenation-name">
                    <div className="organaiz-name-div">
                        <p className="organaiz-name-name">level 1 Defenation</p>
                        <p className="organaiz-name-set">set the name of your first level of grouping</p>
                    </div>
                  
                    <div className="organaiz-name-ebridge"> team</div>
              
                    <br/>
                    <div className="organaiz-name-div">
                        <p className="organaiz-name-name">level 2 Defenation</p>
                        <p className="organaiz-name-set">set the name of your second level of grouping</p>
                    </div>
                     
                    <div className="organaiz-name-ebridge"> test</div>
                </div>
                <br/>
                <div className="organaiz-description">
                    Accessibility
                </div>
                <div className="defenation-name1">
                    <div className="organaiz-name-div">
                        <p className="organaiz-name-name">Public visibility</p>
                        <p className="organaiz-name-set">set to ON to make the organaization visible to the public</p>
                    </div>
                  
                    <div className="organaiz-name-ebridge">   
                      <input type="radio" className="organaiz-name-ebridge-radio"/>
                    <p>OFF</p></div>
              
                    <br/>
                    <div className="organaiz-name-div">
                        <p className="organaiz-name-name">Deactivate Organization</p>
                        <p className="organaiz-name-set1">CAUTION : when deactivate ,this organaization will not
                        be Accessibile by anyone,No Data can be accessed or changed unless re-activated by an admin
                         </p>
                    </div>
                     
                    <button  className="organaiz-name-ebridge1"> Deactivate</button>
                </div>
                
   

            </div>
        </div>
    )
}
export default AdminSetting;