import React,{useState} from "react";
import './style.css';
import * as FaIcons from 'react-icons/fa';
import * as HiIcons from 'react-icons/hi';
import * as GrIcons from 'react-icons/gr';
import {  useHistory } from "react-router-dom";
const AdminTest =()=>{
    const [testFound,setTestFound]=useState(0);
    const [testNum,setTestNum]=useState(0);
    const navigate=useHistory(); 
    const createTestHandle=()=>{
        navigate.push('/admincreatetest');
    }
    return(
        <div className="Admin-test-section">
                      <h4 className="test-h4">Tests</h4>
                      <button className="test-butn" onClick={createTestHandle}><GrIcons.GrAdd className="test-butn-icon"/>Create Test</button>
            <div className="at-one">
                <div className="ongoing">
                    <div className="ongoing-icon-div">
                    <FaIcons.FaAirbnb className="ongo-icon" />
                    </div>

                    <div className="ongoing-div">
                        <h4>1</h4>
                        <p>Ongoing Tests</p>
                    </div>


                </div>
                <div className="ongoing">
                    <div className="candi-icon-div">
                    <FaIcons.FaBattleNet className="candi-icon" />
                    </div>

                    <div className="ongoing-div">
                        <h4>0%</h4>
                        <p>Candidate Participation</p>
                    </div>


                </div>
                <div className="Assessed">
                    <div className="assessed-icon-div">
                    <HiIcons.HiAcademicCap className="Assessed-icon" />
                    </div>

                    <div className="ongoing-div">
                        <h4>0</h4>
                        <p>Candidate Assessed</p>
                    </div>


                </div>

            </div>



            <div className="at-two">
                <div className="test-row-one">
                    <p>showing tests from</p>
                    <select>
                        <option>All Team </option>
                        <option>Default Group</option>
                    </select>
                    <input placeholder="search text" className="test-search-text"/>
                </div>
                <div className="test-row-two">
                    <p className="p1">Name</p>
                    <p className="p2">Last Activity</p>
                    <p className="p3"> Invited</p>
                    <p className="p4">Candidate_Participation</p>
                    <p className="p5">Status</p>
                    <p className="p6">Owner</p>

                </div>
                <div className="test-row-two">
                    <p className="p1">Css/Html/JavaScript</p>
                    <p className="p2">A month ago</p>
                    <p className="p3"> 0 peoples</p>
                    <p className="p4">No test Takers</p>
                    <p className="p5">Ongoing</p>
                    <p className="p6">mohammad mohammad</p>

                </div>
                <di className='test-row-three'>
                    <p >{testFound} Tests Found</p>
                    <div className="test-pages">
                    <p>Tests Per Pages</p>
                    <select>
                        <option>10</option>
                        <option>20</option>
                        <option>30</option>
                    </select>
                    </div>
  

                </di>
            </div>
        </div>
    )
}
export default AdminTest;