import React   from "react";
import './style.css';
import imm from '../../images/inteligantartifical.png';
import imm1 from '../../images/pngtree-algorithm-icon-png-image_6607438.png';
import imm2 from '../../images/png-transparent-logo-brand-letter-c-text-computer-logo-removebg-preview.png';
import imm3 from '../../images/png-transparent-python-logo-thumbnail-removebg-preview.png';
import imm4 from '../../images/png-clipart-c-logo-c-programming-language-computer-icons-computer-programming-programming-miscellaneous-blue-thumbnail-removebg-preview.png';
import imm5 from '../../images/png-transparent-c-logo-the-c-programming-language-computer-icons-computer-programming-source-code-programming-miscellaneous-template-blue-removebg-preview.png';
import imm6 from '../../images/download-removebg-preview.png';
import imm7 from '../../images/java-removebg-preview.png';
import imm8 from '../../images/28230600px-Neural_network.svg.png';
import imm9 from '../../images/unnamed-removebg-preview.png';
import imm10 from '../../images/download-removebg-preview (1).png';
import imm11 from '../../images/png-clipart-ruby-on-rails-web-framework-computer-programming-programming-language-ruby-ruby-on-rails-ruby-removebg-preview.png'

const Allscills =()=>{
    
        return(
           
            <div className="skills-section">
                <div className="skills-container">
                    <div className="viewskills">
                         <div className="first-skill">
                            <img src={imm}  className="im1"/>
                            <div>
                                <h3 >Artifical Intellegant</h3>
                                <p>computer science and robust database to enable problem solving</p>
                            </div>
                            
                          </div>
                         <div className="first-skill">
                            <img src={imm1}  className="im1"/>
                            <div>
                                <h3 >Algorithms</h3>
                                <p>solving a problem or performing a computation </p>
                            </div>
                            
                         </div>
                         <div className="first-skill">
                            <img src={imm2}  className="im1"/>
                            <div>
                                <h3 >C  language</h3>
                                <p>developing system software, application software , embaded system</p>
                            </div>
                         </div>
                         <div className="first-skill">
                            <img src={imm3}  className="im1"/>
                            <div>
                                <h3 >Python</h3>
                                <p>software developers, for build control and managment ,testing </p>
                            </div>
                         </div>
                         <div className="first-skill">
                         <img src={imm4}  className="im1"/>
                            <div>
                                <h3 >C# language</h3>
                                <p>create number of different programs and applications </p>
                            </div>
                         </div>
                         <div className="first-skill">
                         <img src={imm5}  className="im1"/>
                            <div>
                                <h3 >C++ language</h3>
                                <p>a genera-purpose programming and coding language</p>
                            </div>
                         </div>
                         <div className="first-skill">
                            <img src={imm6}  className="im1"/>
                            <div>
                                <h3 >SQL DB</h3>
                                <p>to communate with database (sorting and retriving data from databases)</p>
                            </div>
                         </div>
                         <div className="first-skill">
                            <img src={imm7}  className="im1"/>
                            <div>
                                <h3 >Java</h3>
                                <p>construct applications in laptop , data centers , game consoles , cell devices </p>
                            </div>
                          </div>
                          <div className="first-skill">
                            <img src={imm8}  className="im1"/>
                            <div>
                                <h3 >Neural Network</h3>
                                <p>help computers make intelligent decision with limited human assistance  </p>
                            </div>
                          </div>
                          <div className="first-skill">
                            <img src={imm9}  className="im1"/>
                            <div>
                                <h3 >Fluter</h3>
                                <p>allows developers to create web, desktop, and cross-platform apps that run on android and ios devices</p>
                            </div>
                          </div>
                          <div className="first-skill">
                            <img src={imm10}  className="im1"/>
                            <div>
                                <h3 >Matlab</h3>
                                <p>analyze and design systems and products that transform our world</p>
                            </div>
                          </div>
                          <div className="first-skill">
                            <img src={imm11}  className="im1"/>
                            <div>
                                <h3 >Ruby</h3>
                                <p>build web applications and it useful for other programming projects</p>
                            </div>
                            <div className="footer"></div>  
                          </div>
                        
                    </div>
                    
                </div>
                
            </div>
        )
    }

export default Allscills;