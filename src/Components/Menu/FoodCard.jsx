import React from "react";
import { Card, Row, Col, Button,Container } from "react-bootstrap";
import { LiaRupeeSignSolid } from "react-icons/lia";
const FoodCard = () => {
    return (
      <Container>
    <Row className="justify-content-center my-4">
      <Col xs={12} sm={8} md={6} lg={4} className="g-4">
        <Card className="shadow rounded-4 overflow-hidden">
          <Card.Img
            variant="top"
            src="https://media-cdn2.greatbritishchefs.com/media/pr4hfj4u/img16469.whqc_768x512q80fpt510fpl498.jpg" 
            style={{ height: "320px", objectFit: "cover" }}
          />
          <Card.Body>
            <Card.Title>Meen curry</Card.Title>
            <Card.Subtitle className="mb-2 text-muted">
              This Fragrant Fish Curry is a Staple in Kerala
            </Card.Subtitle>

            <Button variant="warning" size="sm" className="mb-2 rounded-pill">
              Ingredients
            </Button>

            <Card.Text style={{ fontSize: "0.85rem", color: "#555" }}>
              Coconut, Tamarind, Salt, Turmeric, Onions, Oil, Water, Garlic,
              Tomato, and an array of spices. Some recipes may also call for
              coconut milk, kokum, ginger, mustard seeds, chili powder,
              coriander seeds, curry leaves, grated coconut, and more.
            </Card.Text>

            <div className="d-flex align-items-center mt-3">
              <strong className="me-2">4.2</strong>
              <span style={{ color: "#fbbf24" }}>★★★★☆</span>
            </div>

                      <div className="d-flex justify-content-between align-items-center mt-3">
                
              <h5 className="mb-0"> <LiaRupeeSignSolid />550</h5>
           
            </div>

            <Button variant="dark" className="w-100 mt-3 rounded-pill">
              Order
            </Button>
          </Card.Body>
        </Card>
          </Col>
          <Col xs={12} sm={8} md={6} lg={4} className="g-4">
        <Card className="shadow rounded-4 overflow-hidden">
          <Card.Img
            variant="top"
            src="https://amritsruae.com/blog/wp-content/uploads/2022/01/paneer-tikka-masala-800x510.jpg" 
            style={{ height: "320px", objectFit: "cover" }}
          />
          <Card.Body>
            <Card.Title>Paneer tikka masala</Card.Title>
            <Card.Subtitle className="mb-2 text-muted">
              This Paneer tikka masala is freshly made with cream.
            </Card.Subtitle>

            <Button variant="warning" size="sm" className="mb-2 rounded-pill">
              Ingredients
            </Button>

            <Card.Text style={{ fontSize: "0.85rem", color: "#555" }}>
              Coconut, Tamarind, Salt, Turmeric, Onions, Oil, Water, Garlic,
              Tomato, and an array of spices. Some recipes may also call for
              coconut milk, kokum, ginger, mustard seeds, chili powder,
              coriander seeds, curry leaves, grated coconut, and more.
            </Card.Text>

            <div className="d-flex align-items-center mt-3">
              <strong className="me-2">4.2</strong>
              <span style={{ color: "#fbbf24" }}>★★★★☆</span>
            </div>

                      <div className="d-flex justify-content-between align-items-center mt-3">
                
              <h5 className="mb-0"> <LiaRupeeSignSolid />350</h5>
           
            </div>

            <Button variant="dark" className="w-100 mt-3 rounded-pill">
              Order
            </Button>
          </Card.Body>
        </Card>
      </Col>
      <Col xs={12} sm={8} md={6} lg={4} className="g-4">
        <Card className="shadow rounded-4 overflow-hidden">
          <Card.Img
            variant="top"
            src="https://ichef.bbci.co.uk/food/ic/food_16x9_1600/recipes/chicken_curry_61994_16x9.jpg" 
            style={{ height: "320px", objectFit: "cover" }}
          />
          <Card.Body>
            <Card.Title>Chicken curry</Card.Title>
            <Card.Subtitle className="mb-2 text-muted">
              This Fragrant Fish Curry is a Staple in Kerala
            </Card.Subtitle>

            <Button variant="warning" size="sm" className="mb-2 rounded-pill">
              Ingredients
            </Button>

            <Card.Text style={{ fontSize: "0.85rem", color: "#555" }}>
              Coconut, Tamarind, Salt, Turmeric, Onions, Oil, Water, Garlic,
              Tomato, and an array of spices. Some recipes may also call for
              coconut milk, kokum, ginger, mustard seeds, chili powder,
              coriander seeds, curry leaves, grated coconut, and more.
            </Card.Text>

            <div className="d-flex align-items-center mt-3">
              <strong className="me-2">4.2</strong>
              <span style={{ color: "#fbbf24" }}>★★★★☆</span>
            </div>

                      <div className="d-flex justify-content-between align-items-center mt-3">
                
              <h5 className="mb-0"> <LiaRupeeSignSolid />550</h5>
           
            </div>

            <Button variant="dark" className="w-100 mt-3 rounded-pill">
              Order
            </Button>
          </Card.Body>
        </Card>
      </Col>

            </Row>
            </Container>
  );
};

export default FoodCard;
