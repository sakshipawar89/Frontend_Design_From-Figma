import React from 'react'
import Card from 'react-bootstrap/Card';
import './Technology.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import htmlpic from './htmlpic.png'
import cssimg from './cssimg.png'
import reactimg from './reactimg.png'
import javasciptimg from './javascriptimg.png'
import expressimg from './expressimg.png' 
import MYsql from './MYsql.png'
import Mongoimg from './Mongoimg.png'
import Bootrapimg from './Bootrapimg.png'
import './Project.css'
import node from './node.png'
function Technology() {
  return (

    <>  
      <h1 className='skillstextlang text-center' id='skills'>SKILLS</h1>
   
      <h4 className=' text-center skillstext1'>Frontend</h4>
      
      <Row className=' d-flex justify-content-center '>
        <Col lg={2} sm={6} className='m-2 d-flex justify-content-center'>
          <Card border="primary" className="card m-2   ">

            <Card.Body>
              <img src={htmlpic} alt="img not found" className="img" />
              <p className="text-light imgtext text-center">HTML</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={2} sm={6} className='m-2 d-flex justify-content-center' >
          <Card border="primary" className="card m-2">
            <Card.Body>
              <img src={cssimg} alt="img not found" className="img" />
              <p className="text-light imgtext text-center" >CSS</p>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={2} sm={6} className='m-2 d-flex justify-content-center'>
          <Card border="primary" className="card m-2 justify-content-center">
            <Card.Body>
              <img src={javasciptimg} alt="img not found" className="img" />
              <p className="text-light imgtext text-center">Javascript</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={2} sm={6} className='m-2 d-flex justify-content-center'>
          <Card border="primary" className="card m-2">

            <Card.Body>
              <img src={reactimg} alt="img not found" className="img" />
              <p className="text-light imgtext text-center">React</p>
            </Card.Body>
          </Card>
        </Col>
        <Col sm={6} lg={2} className='m-2 d-flex justify-content-center'>
          <Card border="primary" className="card m-2">

            <Card.Body>
              <img src={Bootrapimg} alt="img not found" className="img" />
              <p className="text-light imgtext text-center">BOOTSTRAP</p>
            </Card.Body>
          </Card>
        </Col>


      </Row>

      <h4 className='text-center skillstext1'>Backend</h4>

      <Row className='m-2'>
        <Col sm={6} lg={2}  className='m-2  d-flex justify-content-center'>
          <Card border="primary" className="card m-2">
            <Card.Body>
              <img src={node} alt="img not found" className="img" />
              <p className="text-light imgtext text-center" >Nodejs</p>
            </Card.Body>
          </Card>
        </Col>

        <Col sm={6} lg={2} className='m-2 d-flex justify-content-center'>
          <Card border="primary" className="card m-2">
            <Card.Body>
              <img src={Mongoimg} alt="img not found" className="img" />
              <p className="text-light imgtext text-center" >MongoDb</p>
            </Card.Body>
          </Card>
        </Col>
        <Col sm={6} lg={2} className='m-2 d-flex justify-content-center'>
          <Card border="primary" className="card m-2">
            <Card.Body>
              <img src={MYsql} alt="img not found" className="img" />
              <p className="text-light imgtext text-center" >MYsql</p>
            </Card.Body>
          </Card>
        </Col>
        <Col sm={6} lg={2} className='m-2 d-flex justify-content-center'>
          <Card border="primary" className="card m-2">
            <Card.Body>
              <img src={expressimg} alt="img not found" className="img" />
              <p className="text-light imgtext text-center" >Expressjs</p>
            </Card.Body>
          </Card>
        </Col>
        </Row>

    </>
  )
}

export default Technology