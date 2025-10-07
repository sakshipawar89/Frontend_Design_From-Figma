import React  from "react";
import { Navbar, Nav } from "react-bootstrap";
import { FaHome, FaCode, FaGraduationCap, FaCertificate, FaPhoneAlt } from "react-icons/fa"; 
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FaEnvelope } from 'react-icons/fa';
import { faLinkedin, faGithub} from "@fortawesome/free-brands-svg-icons";
import './Home.css'

function Home() {
  
  return (
    <><Navbar expand="lg" className="curved-navbar  " id='home'>
      <Navbar.Brand href="#home" className="ms-3">SAKSHI PAWAR</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="mx-auto m-2 P-2">
          <Nav.Link href="#home">
            <FaHome /> Home
          </Nav.Link>
          <Nav.Link href="#Aboutus">
            <FaCertificate /> About me
          </Nav.Link>
          <Nav.Link href="#education">
            <FaGraduationCap /> Education
          </Nav.Link>
          <Nav.Link href="#skills">
            <FaCode /> Skills
          </Nav.Link>
       
<Nav.Link href="#contactus">
  <FaPhoneAlt /> Contact Us
</Nav.Link>
          </Nav>
          <Nav className=" m-3">
          <Nav.Link href="https://www.linkedin.com/in/sakshi-pawar-bb8a0727b/" target="_blank">
            <FontAwesomeIcon icon={faLinkedin} size="lg" />
          </Nav.Link>
          <Nav.Link href="https://github.com/sakshipawar89" target="_blank"  >
            <FontAwesomeIcon icon={faGithub} size="lg" />
          </Nav.Link>
          <Nav.Link href="mailto:pawarsakshi089@gmail.com">
  <FaEnvelope /> 
</Nav.Link>
            </Nav>
      
      </Navbar.Collapse>
    </Navbar>
  
    </>
  )
}
export default Home