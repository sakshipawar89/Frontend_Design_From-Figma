import React from 'react'
import Form from 'react-bootstrap/Form';
import { Row } from 'react-bootstrap'
import Col from 'react-bootstrap/Col';

import contactimgbg from 'E:/myportfolioapp/myportfolio/src/components/contactimgbg.png'
import Button from 'react-bootstrap/Button';
import './conimg.css'
function Contactus() {
    return (

        <>
            <div className='py-5' id='contactus'>
                <h1 className='maintext1 text-center'>Contact Me</h1>
            <Row className='formtext py-5' id='contactus '>
                <Col lg={6} sm={12} className='col1  mb-2'>
                    <img src={contactimgbg} alt='al' className='h-100  w-100 conimg'/>
                </Col>

                <Col lg={6} sm={12} className='col1  mb-2 '>
                    <Form>
                        <Row>

                            <h1 className='maintext12 text-center mb-4'>HIRE ME</h1>
                            <Col>
                                <Form.Label className='text'>First Name:</Form.Label>
                                <Form.Control placeholder="First name" />
                            </Col>
                            <Col>
                                <Form.Label className='text'>Last Name:</Form.Label>
                                <Form.Control placeholder="Last name" />
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <Form.Label className='text mb-3'>Email address:</Form.Label>
                                <Form.Control placeholder="First name" />
                            </Col>
                            <Col>
                                <Form.Label className='text'>Phone No.:</Form.Label>
                                <Form.Control placeholder="Last name" />
                            </Col>

                            <Form.Group className="mb-4" controlId="exampleForm.ControlTextarea1">
                                <Form.Label className='text'>Message</Form.Label>
                                <Form.Control as="textarea" rows={3} />
                            </Form.Group>
                                <div className='text-center'>   <
                                    Button variant="light ">Submit</Button></div>
                        </Row>
                    </Form>
                </Col>

                </Row>
                </div>
        </>
    )
}

export default Contactus