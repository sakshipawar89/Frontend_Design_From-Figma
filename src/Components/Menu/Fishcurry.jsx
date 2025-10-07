import React from 'react';
import { Button, Card, Row, Col, Container } from 'react-bootstrap';
import './menufish.css';
import { LiaRupeeSignSolid } from "react-icons/lia";
function Fishcurry() {
  return (
    <Container className=' d-flex justify-content-center align-items-center'>
      <Row>
        <Col xs={12} lg={6} className='g-4'>
          <Card className="fish-card text-center">
            <Card.Img
              variant="top"
              src="https://www.symprove.com/cdn/shop/articles/fish-curry_47fc720b-3005-45f0-994f-4c1858197cf6.jpg?v=1669741814&width=1500"
              className="fish-img"
            />
            <Card.Body>
              <Card.Title className="fs-3 fw-bold">Fish Curry</Card.Title>
              <Card.Text className="mb-3 text-muted">
                A delicious South Indian-style fish curry made with fresh spices and coconut milk.
              </Card.Text>
              <Row className='g-2'>
                <Card className="inner-detail-card shadow-sm">
                  <Row className="m-2">
                  <Col xs={10} lg={10} className="text-start">
  <h4>Meen curry</h4>
  <p className="inner-description">
    This fragrant fish curry is a staple in Kerala
  </p>
  <h6><LiaRupeeSignSolid /> 390</h6>
</Col>
<Col xs={2} lg={2} className="d-flex justify-content-center align-items-center">
  <Button
    variant="warning"
    className="rounded-circle fs-4 add-btn"
  >
    +
  </Button>
</Col>

                  </Row>
                </Card>
                {/* row 2 */}
                <Card className="inner-detail-card shadow-sm">
                  <Row className="m-2">
                    <Col xs={10} lg={10} className='text-start'>
                    <h4 >
                    Malvani Fish Curry
                      </h4>
                      <p className="inner-description">
                        This fragrant fish curry is a staple in Kerala
                      </p>
                      <h6><LiaRupeeSignSolid /> 390 </h6>
                    </Col>
                    <Col xs={2} lg={2} className="d-flex justify-content-center align-items-center">
  <Button
    variant="warning"
    className="rounded-circle fs-4 add-btn"
  >
    +
  </Button>
</Col>
                  </Row>
                </Card>
                {/* card3 */}

                <Card className="inner-detail-card shadow-sm">
                  <Row className="m-2">
                  <Col xs={10} lg={10} className='text-start'>
                    <h4 >
                   chettinood fish Curry
                      </h4>
                      <p className="inner-description">
                        This fragrant fish curry is a staple in Kerala
                      </p>
                      <h6><LiaRupeeSignSolid /> 390 </h6>
                    </Col>
                    <Col xs={2} lg={2} className="d-flex justify-content-center align-items-center">
  <Button
    variant="warning"
    className="rounded-circle fs-4 add-btn"
  >
    +
  </Button>
</Col>
                  </Row>
                </Card>
{/* card4 */}
                <Card className="inner-detail-card shadow-sm">
                  <Row className="m-2 ">
                  <Col xs={10} lg={10}  className='text-start'>
                    <h4 >
                  Meen fish Curry
                      </h4>
                      <p className="inner-description">
                        This fragrant fish curry is a staple in Kerala
                      </p>
                      <h6><LiaRupeeSignSolid /> 390 </h6>
                    </Col>
                    <Col xs={2} lg={2} className="d-flex justify-content-center align-items-center">
  <Button
    variant="warning"
    className="rounded-circle fs-4 add-btn"
  >
    +
  </Button>
</Col>
                  </Row>
                </Card>
              </Row>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6} xs={12} className='g-4'>
        <Card className="fish-card text-center">
            <Card.Img
              variant="top"
              src="https://www.teaforturmeric.com/wp-content/uploads/2023/11/palak-paneer-recipe.jpg"
              className="fish-img"
            />
            <Card.Body>
              <Card.Title className="fs-3 fw-bold">Paneer</Card.Title>
              <Card.Text className="mb-3 text-muted">
                A delicious Paneer made with spices and fresh cream.
              </Card.Text>
              <Row className='g-2'>
                <Card className="inner-detail-card shadow-sm">
                  <Row className="m-2">
                    <Col xs={10} lg={10}  className='text-start'>
                      <h4 >
                       Paneer tikka masala
                      </h4>
                      <p className="inner-description">
                        This fragrant fish curry is a staple in Kerala
                      </p>
                      <h6><LiaRupeeSignSolid /> 390 </h6>
                    </Col>
                    <Col xs={2} lg={2} className="d-flex justify-content-center align-items-center">
  <Button
    variant="warning"
    className="rounded-circle fs-4 add-btn"
  >
    +
  </Button>
</Col>

                  </Row>
                </Card>
                {/* row 2 */}
                <Card className="inner-detail-card shadow-sm">
                  <Row className="m-2">
                    <Col xs={10} lg={10}  className='text-start'>
                    <h4 >
                Paneer Roll
                      </h4>
                      <p className="inner-description">
                        This fragrant fish curry is a staple in Kerala
                      </p>
                      <h6><LiaRupeeSignSolid /> 390 </h6>
                    </Col>
                    <Col xs={2} lg={2} className="d-flex justify-content-center align-items-center">
  <Button
    variant="warning"
    className="rounded-circle fs-4 add-btn"
  >
    +
  </Button>
</Col>
                  </Row>
                </Card>
                {/* card3 */}

                <Card className="inner-detail-card shadow-sm">
                  <Row className="m-2">
                  <Col xs={10} lg={10}  className='text-start'>
                    <h4 >
                Panner Roll
                      </h4>
                      <p className="inner-description">
                        This fragrant fish curry is a staple in Kerala
                      </p>
                      <h6><LiaRupeeSignSolid /> 390 </h6>
                    </Col>
                    <Col xs={2} lg={2} className="d-flex justify-content-center align-items-center">
  <Button
    variant="warning"
    className="rounded-circle fs-4 add-btn"
  >
    +
  </Button>
</Col>
                  </Row>
                </Card>
{/* card4 */}
                <Card className="inner-detail-card shadow-sm">
                  <Row className="m-2 ">
                  <Col xs={10} lg={10}  className='text-start'>
                    <h4 >
              Palak Paneer
                      </h4>
                      <p className="inner-description">
                        This fragrant fish curry is a staple in Kerala
                      </p>
                      <h6><LiaRupeeSignSolid /> 390 </h6>
                    </Col>
                    <Col xs={2} lg={2} className="d-flex justify-content-center align-items-center">
  <Button
    variant="warning"
    className="rounded-circle fs-4 add-btn"
  >
    +
  </Button>
</Col>
                  </Row>
                </Card>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Fishcurry;
