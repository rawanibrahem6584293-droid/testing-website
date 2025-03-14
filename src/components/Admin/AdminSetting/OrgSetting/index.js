import React from "react";
import './style.css';
import { useHistory } from "react-router-dom";
import * as FaIcons from 'react-icons/fa';
import * as CiIcons from 'react-icons/ci';
const OrgSetting = () =>
{
    const navigate = useHistory();
    const GeneralPage = () =>
    {
        navigate.push('/adminsetting')
    }
    const OrgPage = () =>
    {
        navigate.push('/orgsetting');
    }
    const GroupsPage = () =>
    {
        navigate.push('/groupsetting');
    }
    const PersonalizePage = () =>
    {
        navigate.push('/personalizesetting');
    }
    const AdvancedPage = () =>
    {
        navigate.push('/advacedsetting');
    }
    const PreferancePage = () =>
    {
        navigate.push('/preferencesetting');
    }
    const CandidatePage = () =>
    {
        navigate.push('/candidatesetting');
    }
    const AboutPage = () =>
    {
        navigate.push('/aboutsetting');
    }
    const IntegrationPage = () =>
    {
        navigate.push('/integrationsetting');
    }
    const NotificationsgPage = () =>
    {
        navigate.push('/notisetting');
    }
    const SubscripationsgPage = () =>
    {
        navigate.push('/subscribsetting');
    }
    const InvoicesPage = () =>
    {
        navigate.push('/invoicesetting');
    }
    return (
        <div>
            <div className="admin-setting-one">
                <button onClick={GeneralPage} className="setting-option" > General </button><br />
                <button className="setting-option" onClick={OrgPage}> Org Members</button><br />
                <button className="setting-option" onClick={GroupsPage}> Groups </button><br />
                <button className="setting-option" onClick={PersonalizePage}> Personalize </button><br />
                <button className="setting-option" onClick={AdvancedPage}> Advanced Access</button><br />
                <button className="setting-option" onClick={PreferancePage}> Preferance</button><br />
                <button className="setting-option" onClick={CandidatePage}> Candidate Report</button><br />
                <button className="setting-option" onClick={AboutPage}> About</button><br />
                <button className="setting-option" onClick={IntegrationPage}> Integration</button><br />
                <button className="setting-option" onClick={NotificationsgPage}> Notifications</button><br />
                <hr className="setting-option-hr" />
                <button className="setting-option" onClick={SubscripationsgPage}> Subscripation and credits</button><br />
                <button className="setting-option" onClick={InvoicesPage}> invoices</button>

            </div>
            <div className="Test-template-two">
                <div className="organaiz-name-1">
                    <div className="organaiz-name-div">
                        <p className="organaiz-name-name">Members</p>
                        <p className="organaiz-name-set">Add team Members to your organaization anddefine their access permissions</p>
                    </div>
                    <div className="organaiz-name-ebridge">
                        <input className="organaiz-name-ebridge-input" placeholder="find" />
                        <FaIcons.FaSearch className="organaiz-name-ebridge-icon" />
                    </div>

                </div>
                
                <div className="organaiz-name1">
                    <div className="organaiz-name-div">
                        <p className="organaiz-name-name1">Email </p>

                    </div>
                    <div className="organaiz-name-ebridge11"> Access</div>

                </div>
                <div className="organaiz-name1">
                    <div className="organaiz-name-div">
                        <div className="organaiz-name-name1">
                            <input placeholder="Enter Email" />
                        </div>


                    </div>
                    <div className="organaiz-name-ebridge">
                        <input className="organaiz-name-ebridge-input" placeholder="Read" />
                        <CiIcons.CiCircleChevDown className="organaiz-name-ebridge-icon" /></div>

                </div>
            </div>
        </div>
    )
}
export default OrgSetting;