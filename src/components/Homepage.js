import React from 'react'
import { Row } from 'react-bootstrap'
import Container from 'react-bootstrap/Container';
// import download from './download.jpg'
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import './Home.css'
import sakshiimg from './sakshiimg.png'
const CV='/RESUME.pdf'
function Homepage() {
  
  return (
 
    <>
      
  
        <Container fluid className=" py-5" >
          <Row >
          <Col sm={12} lg={6} md={6} className="text-center align-content-center ">
      
          <div className="nameani py-3">
      <h2 className="heading">I'm SAKSHI</h2>
      <h2 className="heading">I'm  SAKSHI</h2>
    </div>
              
              <p className="name2">A MERN STACK DEVELOPER</p>
              <p className="name3 align-content-content">
                "Hi, I'm Sakshi, a passionate MERN stack developer who specializes in crafting dynamic and user-friendly web applications.
              </p>
              <Button variant="outline-light" className="m-2">
            Contact
              </Button>
              <Button variant="outline-light" className="m-2"  onClick={()=>window.open(CV,"_blank")}>
           Download CV
              </Button>
            </Col>
          <Col sm={12} lg={6} md={6} className=" justify-content-center  ">
          <div className="hexagon-container">
              <div className="profile-img-container text-center  hexagon-image">
                <img
                  src={sakshiimg}
                  alt="Profile"
                  className="profile-img img-fluid "
                
                />
              </div>
              </div>
            </Col>
          </Row>
        </Container>
     
    </>
  )
}

export default Homepage
