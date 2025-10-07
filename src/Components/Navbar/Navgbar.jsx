import React from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import './nav.css'
import img from '../Images/foodlogo.png'
const Navgbar = () => {
  return (
    <Navbar expand="lg" style={{ backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      <Container>
        <Navbar.Brand style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#333' }}><img src={img} alt="" className='lohgo'/><span>FoodHalt</span></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-3">
            <Nav.Link href="#" className="custom-link text-bold" >Home</Nav.Link>
            <Nav.Link href="#" className="custom-link text-bold">Menu</Nav.Link>
            <Nav.Link href="#" className="custom-link text-bold">Contact</Nav.Link>
            <NavDropdown title="Dropdown" id="basic-nav-dropdown" className="custom-link text-bold">
              <NavDropdown.Item href="#">Action</NavDropdown.Item>
              <NavDropdown.Item href="#">Another action</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#">Something else</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navgbar;
