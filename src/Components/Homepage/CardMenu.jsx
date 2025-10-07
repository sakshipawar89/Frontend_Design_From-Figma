import React from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import './cardMenu.css'

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container } from 'react-bootstrap';
function CardMenu() {
  return (
    <>
      <Container className='py-5'>
        <Row className='g-4'>
          <Col lg={4} xs={6}>
            <Card className='cardshadow'>
              <Card.Img variant="top" src="https://www.symprove.com/cdn/shop/articles/fish-curry_47fc720b-3005-45f0-994f-4c1858197cf6.jpg?v=1669741814&width=1500" className='cardimg' />
              <Card.Body>
                <div>
                  <h3 className='text-center menutext'>Fishcurry  <Button variant="warning" className="rounded-circle fs-4 p-0" style={{ width: '40px', height: '40px' }}>
                +
              </Button></h3>
                </div>
               
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4} xs={6}>
            <Card className='cardshadow' >
              <Card.Img variant="top" src="https://static.india.com/wp-content/uploads/2024/03/chicken-curry.jpg##image/jpg" className='cardimg' />
              <Card.Body>
              <div>
                  <h3 className='text-center menutext'>Chicken  <Button variant="warning" className="rounded-circle fs-4 p-0" style={{ width: '40px', height: '40px' }}>
                +
              </Button></h3>
                </div>
              
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4} xs={6}>
            <Card className='cardshadow'>
              <Card.Img variant="top" src="https://s.lightorangebean.com/media/20240914160809/Spicy-Penne-Pasta_-done.png" className='cardimg' />
              <Card.Body>
              <div>
                  <h3 className='text-center menutext'>pasta  <Button variant="warning" className="rounded-circle fs-4 p-0" style={{ width: '40px', height: '40px' }}>
                +
              </Button></h3>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4} xs={6} > 
            <Card className='cardshadow' >
              <Card.Img variant="top" src="https://food.fnr.sndimg.com/content/dam/images/food/fullset/2017/8/31/0/Jet-Tila_Classic-Lo-Mein-Noodles_s3x4.jpg.rend.hgtvcom.1280.960.suffix/1504202397012.webp" className='cardimg' />
              <Card.Body>
              <div>
                  <h3 className='text-center menutext'>pasta <Button variant="warning" className="rounded-circle fs-4 p-0" style={{ width: '40px', height: '40px' }}>
                +
              </Button></h3>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4} xs={6}>
            <Card className='cardshadow'>
              <Card.Img variant="top" src="https://www.teaforturmeric.com/wp-content/uploads/2023/11/palak-paneer-recipe.jpg" className='cardimg' />
              <Card.Body>
              <div>
                  <h3 className='text-center menutext'>Panner <Button variant="warning" className="rounded-circle fs-4 p-0" style={{ width: '40px', height: '40px' }}>
                +
              </Button></h3>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={4} xs={6}>
            <Card className='cardshadow'>
              <Card.Img variant="top" src="https://curlytales.com/wp-content/uploads/2023/11/This-Diwali-Try-Making-This-Diwali-Special-Thali-All-Recipes-Inside-1.jpg" className='cardimg' />
              <Card.Body>
              <div>
                  <h3 className='text-center menutext'>Thali <Button variant="warning" className="rounded-circle fs-4 p-0" style={{ width: '40px', height: '40px' }}>
                +
              </Button></h3>
                </div> 
              </Card.Body>
            </Card>
          </Col>


        </Row>
      </Container>
    </>
  )
}

export default CardMenu