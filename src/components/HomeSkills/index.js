import "./style.css";
import { Container, Row, Col } from "react-bootstrap";
//import Carousel from "react-multi-carousel";
//import "react-multi-carousel/lib/styles.css";
//import 'bootstrap/dist/css/bootstrap.min.css';
//import "react-multi-carousel/lib/";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import meter1 from '../../images/75-loading-bar-sign-260nw-1291317610-removebg-preview.png';
import meter2 from '../../images/Simple-Circle-Progress-Indicator-Plugin-with-jQuery-CSS3-Progress-Circle-removebg-preview.png';
import meter3 from '../../images/pngtree-round-progress-bar-image_1273541-removebg-preview.png';
const HomeSkills = () => {
const images=[
   {
    url:meter1,
    description:"dhsghdd"
   },
   {
    url:meter2,
    description:"dhsghdd"
   },
   {
    url:meter3,
    description:"dhsghdd"
   }
]

    return (
        <section className="home-skills" id="home-skills">
            <Container>
                <Row>
                    <Col>
                    <div className="skill-bx">
                        <h2>Skills</h2>
                    
                    <Carousel useKeyboardArrows={true} infiniteLoop={false} className="skill-slider">
                        {images.map((image,index)=>{
                            return(
                                <div className="item-slides">
                                    <img className="slide-img" alt="not" src={image.url} key={index} />
                                    <h5>{image.description}</h5>

                                </div>
                            )
                        })}

                    </Carousel>
                    </div>   
                    </Col>
                </Row>
            </Container>

        </section>
    )
}
export default HomeSkills;