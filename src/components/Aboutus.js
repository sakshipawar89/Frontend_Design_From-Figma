import React from 'react'
import './About.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import sakshiimg from './sakshiimg.png'
import { faLinkedin, faGithub, faInstagram } from "@fortawesome/free-brands-svg-icons";
function Aboutus() {
  return (
    <>
      <div className='borderabt' id='Aboutus'>
      <Row className='py-5 mb-5 '>
          <Col lg={12} sm={12} md={6}>
          <div >
              <div className="profile-img-container1 text-center hexagon-image">
                <img
                  src={sakshiimg}  height={200} width={200}
                  alt="Profile"
                  className="profile-img1 img-fluid "
                
                />
              </div>
              </div>
          <div className='namean'>
            <p className='head text-center'>About me</p>
          </div>
        </Col>
      </Row>
      <Row className='py-5 mb-0'>

        <Col lg={6} sm={12} md={6}>

            <p className='text-white py-4 text-center'>"I am a passionate MERN stack developer currently pursuing  final year of MCA.
              I specialize in building dynamic and responsive web applications, leveraging my expertise in MongoDB, Express.js, React, and Node.js. With a strong foundation in software development, I am eager to contribute to innovative projects and expand my skills further."</p>
        </Col>
        
        <div className=" text-white  d-flex justify-content-center ">
            <div href="https://www.linkedin.com" target="_blank" className='p-3'>
              <FontAwesomeIcon icon={faLinkedin} size="lg" />
            </div>
            <div href="https://github.com" target="_blank" className='p-3' >
              <FontAwesomeIcon icon={faGithub} size="lg" />
            </div>
            <div href="https://www.instagram.com" target="_blank" className='p-3' >
              <FontAwesomeIcon icon={faInstagram} size="lg" />
            </div>
          </div>
      </Row>
      <Row>
        <Col>
        </Col>
      </Row>
</div>

    </>)
}

export default Aboutus