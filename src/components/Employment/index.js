import React  ,{Component} from "react";
import './style.css';
import image1 from '../../images/pricing-strategy-black-glyph-icon-choosing-best-price-for-product-maximizing-profits-increasing-profitability-silhouette-symbol-on-white-space-solid-pictogram-isolated-illustration-vector-removebg-pre.png'
import image2 from '../../images/4146551-200.png';
import image3 from '../../images/208-2083577_free-clipart-pictures-source-cost-effective-icon-png-removebg-preview.png'
import image4 from '../../images/125842.png';
import image5 from '../../images/award-icon-png-19.jpg';
import image6 from '../../images/900967.png';
import image7 from '../../images/6601840.png';
import image8 from '../../images/4230789.png';
class Employment extends Component{
    render(){
        return(
              <div className="features-section">
                <div className="features-section-1">
                    <h1 className="h1">Key Features</h1>
                    <p className="features-title">There are always new features to get the best result 
                       and the best performance from all parties
                    </p>
                </div>
                <div className="features-section-2">
                    <div className="features-second">
                        <img src={image1} alt="notfound"  className="features-image"/>
                        <h3 className="features-second-h3">PRCING</h3>
                        <p className="features-second-p">
                          We are constantly working to improve the quantity of producting
                          and profits ,and we believe in reaching the best capacity  
                        </p>

                    </div>
                    <div className="features-first">
                    <img src={image2} alt="notfound"  className="features-image"/>
                        <h3 className="features-second-h3">About Us</h3>
                        <p className="features-second-p">
                          We are constantly working to improve the quantity of producting
                          and profits ,and we believe in reaching the best capacity  
                        </p>
                    </div>
                    <div className="features-second">
                    <img src={image3} alt="notfound"  className="features-image"/>
                        <h3 className="features-second-h3">EFFECTIVE</h3>
                        <p className="features-second-p">
                          We are constantly working to improve the quantity of producting
                          and profits ,and we believe in reaching the best capacity  
                        </p>
                    </div>
                    <div className="features-first">
                    <img src={image4} alt="notfound"  className="features-image"/>
                        <h3 className="features-second-h3">STRATEGY</h3>
                        <p className="features-second-p">
                          We are constantly working to improve the quantity of producting
                          and profits ,and we believe in reaching the best capacity  
                        </p>
                    </div>
                    <div className="features-second">
                    <img src={image5} alt="notfound"  className="features-image"/>
                        <h3 className="features-second-h3">AWARDS</h3>
                        <p className="features-second-p">
                          We are constantly working to improve the quantity of producting
                          and profits ,and we believe in reaching the best capacity  
                        </p>
                    </div>
                    <div className="features-first">
                    <img src={image6} alt="notfound"  className="features-image"/>
                        <h3 className="features-second-h3">TECHNOLOGY</h3>
                        <p className="features-second-p">
                          We are constantly working to improve the quantity of producting
                          and profits ,and we believe in reaching the best capacity  
                        </p>
                    </div>
                    <div className="features-second">
                    <img src={image7} alt="notfound"  className="features-image"/>
                        <h3 className="features-second-h3">MARKETING</h3>
                        <p className="features-second-p">
                          We are constantly working to improve the quantity of producting
                          and profits ,and we believe in reaching the best capacity  
                        </p>
                    </div>
                    <div className="features-first">
                    <img src={image8} alt="notfound"  className="features-image"/>
                    <h3 className="features-second-h3">SUPPORT</h3>
                        <p className="features-second-p">
                          We are constantly working to improve the quantity of producting
                          and profits ,and we believe in reaching the best capacity  
                        </p>
                    </div>
                   
                </div>
               <div className="end-page"></div>
              </div>
        )
    }
}
export default Employment;