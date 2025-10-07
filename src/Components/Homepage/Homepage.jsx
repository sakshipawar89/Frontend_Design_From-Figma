import React from 'react';
import './Home.css';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import img from '../Images/pizzaimg.png'
import Button from 'react-bootstrap/Button';

function HomePage() {
  return (
    <div className="outer-wrapper ">
      <div className="pill-container">
        <Row >
        
          <Col xs={12} md={6} className="d-flex justify-content-center align-items-center">
            <div className="text-center">
              <img src={img} alt="Food Menu" className="pizzaimg" />
            </div>
          </Col>

     
          <Col xs={12} md={6} className="d-flex justify-content-center align-items-center">
            <div className="text-white text-center">
              <h1 className='head1'>Welcome </h1>
              <p className='head2'>to our Menu </p>
              <Button variant="light" className='menubtn'>View Menu</Button>
            </div>

          </Col>
         
        </Row>
          </div>
          <p className='categories'>Categories</p>
        

              <div className='pill-menu original-box-shadow '>
                  <Row >
          <Col xs={3}  className=''>
            <img src="https://www.ex-coders.com/php-template/fresheat/assets/img/dishes/dishes1_2.png" alt="Food Menu" className="catimg" />
            <p className='text-center'>Pizza</p>
                  </Col>
          <Col xs={3} >
            <img src="https://preview.robertbiswas.com/php/foodily/images/resource/beverage-6.jpg" alt="Food Menu" className="catimg" />
            <p className='text-center'>Dessert</p>
                      </Col>
                      <Col xs={3} >
            <img src="https://thememxpro.com/php-template/qichen/assets/images/instagram/insta-9.jpg" alt="Food Menu" className="catimg" />
            <p className='text-center'>Burger</p>
                      </Col>
                      <Col xs={3}>
            <img src="https://www.ex-coders.com/php-template/fresheat/assets/img/food-items/item1_3.png" alt="Food Menu" className="catimg" />
            <p className='text-center'>Rice</p>
                      </Col>
                  </Row>
                  
              </div>
      {/* for menu        */}
     
    </div>
  );
}

export default HomePage;
