import React from 'react'
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import './Project.css'
import portfolio from 'E:/myportfolioapp/myportfolio/src/components/portfolio.png'
import Button from 'react-bootstrap/Button';
import coffeehouse from 'E:/myportfolioapp/myportfolio/src/components/coffee house.png'
import artgallery from 'E:/myportfolioapp/myportfolio/src/components/art gallery.png'

function Project() {
  return (
    <>
      <h1 className='text-center maintext1'>PROJECTS</h1>
      <Row className='m-2 d-flex justify-content-center py-5'>
        <Col lg={4} sm={12} md={6} className=' d-flex justify-content-center'>
        <Card className="text-white bg-dark projectcard mb-4"  >
      <img
              src={artgallery}
              alt="Card im"
              className='imgofproj img-fluid'
      />
     
        <Card.Title className="text-center text-light ">
              Art studio website (HTML Bootstrap)
              <Button variant="outline-light" className="m-2 ">
            Visit
              </Button>
        </Card.Title>
     
    </Card>
        </Col>

        <Col lg={4} sm={12} md={6} className=' d-flex justify-content-center' >
        <Card className="text-white bg-dark projectcard mb-4">
      <Card.Img
              src={coffeehouse} // Replace with your image URL
                    className='imgofproj'
        alt="Card image"
      />
     
        <Card.Title className="text-center text-light ">
        Coffee house website (HTML CSS)
        <Button variant="outline-light" className="m-2">
               Visit
              </Button>
        </Card.Title>
     
    </Card>
        </Col>

        <Col lg={4} sm={12} md={6} className=' d-flex justify-content-center'>
        <Card className="text-white bg-dark projectcard mb-4">
      <Card.Img
         src={portfolio}  
              alt="Card image"
                    className='imgofproj'
      />
      
        <Card.Title className="text-center text-light mt-2">
              My portfolio (ReactJS BOOTSTRAP)
              <Button variant="outline-light" className="m-2">
               Visit
              </Button>
        </Card.Title>
   
    </Card>
        </Col>
      </Row>
      <h1 className='text-center maintext1 py-3'>Experience</h1>
      <Row className=' m-4 '>
        <Col lg={6} sm={12} md={6} className='d-flex justify-content-center'>
        <Card className='cardexp d-flex justify-content-center'>
      <h3 className='experience text-center mt-3 py-3'>Sumago Infotech private Ltd</h3>
      <Card.Body>
        <Card.Title className='text-center'>6 months Internship</Card.Title>
        <Card.Text className='text-center intern' >
         MERN STACK DEVELOPER INTERN
              </Card.Text>
              <div className='text-center '> <Button >Visit linkedIN</Button></div>
        
      </Card.Body>
    </Card>
        </Col>
      </Row>

    
      </>
  )
}

export default Project