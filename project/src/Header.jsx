import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Header.css';
import Mylogo from "./images/techhubgb.png";
import { Link } from "react-router-dom";

function CustomNavbar() {
  return (
    <Navbar expand="lg" className="bg-black py-2">
      <Container fluid className="px-3">
        <div
          className="bg-dark rounded-pill w-100 px-4 py-2 d-flex flex-column flex-lg-row align-items-center justify-content-between mx-auto"
          style={{ maxWidth: '1100px' }}
        >
          {/* Mobile view: Logo + toggler */}
          <div className="d-flex w-100 justify-content-between align-items-center d-lg-none">
            <Link to="/" className="text-primary fw-bold d-flex align-items-center navbar-brand">
              <img
                src={Mylogo}
                alt="Logo"
                width="100"
                height="34"
                className="d-inline-block align-top me-2"
              />
            </Link>
            <Navbar.Toggle
              aria-controls="navbarScroll"
              className="border-0 custom-toggler"
            />
          </div>

          {/* Desktop view: Logo on the left */}
          <Link to="/" className="text-primary fw-bold d-none d-lg-flex align-items-center navbar-brand">
            <img
              src="https://techhubgb.com/wp-content/uploads/2024/10/techhubgb-1-1536x589.png"
              alt="Logo"
              width="100"
              height="34"
            />
          </Link>

          {/* Navbar content */}
          <Navbar.Collapse id="navbarScroll" className="w-100 mt-3 mt-lg-0">
            <div className="d-flex flex-column flex-lg-row align-items-center justify-content-between w-100">

              {/* Navigation Links */}
              <Nav className="flex-column flex-lg-row mx-auto text-center">
                <Nav.Link href="#home" className="text-light px-3">Home</Nav.Link>
                <NavDropdown title={<span className="text-light">Services</span>} id="navbarScrollingDropdown">
                  <NavDropdown.Item href="#web">Web Development</NavDropdown.Item>
                  <NavDropdown.Item href="#app">App Development</NavDropdown.Item>
                </NavDropdown>
                <Nav.Link as={Link} to="/projects" className="text-light px-3">Projects</Nav.Link>
                <Nav.Link href="#newsroom" className="text-light px-3">Newsroom</Nav.Link>
                <Nav.Link href="#about" className="text-light px-3">About</Nav.Link>
                <Nav.Link href="#contact" className="text-light px-3">Contact</Nav.Link>
                
                {/* New Messages link */}
                <Nav.Link as={Link} to="/messages" className="text-light px-3">Messages</Nav.Link>
              </Nav>

              {/* Auth Links */}
              <div className="mt-3 mt-lg-0 ms-lg-3">
                <Link
                  to="/login"
                  className="me-3 text-decoration-none text-light rounded-pill px-4 py-2 border border-light text-light"
                >
                  Sign in
                </Link>
              </div>

            </div>
          </Navbar.Collapse>
        </div>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;
